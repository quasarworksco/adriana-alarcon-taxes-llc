# Escenas 3D de los flyers.  python escenas.py <escena> <salida.png> <escala 0-1> <muestras>
# Unidades = pulgadas del flyer con sangrado (8.75 x 11.25); x=0 centro, z=0 borde inferior.
import bpy, sys, math
from mathutils import Vector
esc, out, k, ms = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
import os
AQUI = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
F9 = bpy.data.fonts.load(os.path.join(AQUI, 'fuentes', 'h900.ttf'))

def lin(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return [(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c] + [1]

def mat(h, r=.3, m=0, coat=.6, emi=0):
    M = bpy.data.materials.new('m'); M.use_nodes = True
    b = next(n for n in M.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(h); b.inputs['Roughness'].default_value = r
    b.inputs['Metallic'].default_value = m; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .08
    if emi: b.inputs['Emission Color'].default_value = lin(h); b.inputs['Emission Strength'].default_value = emi
    return M

def add(o, M, bev=0, seg=5):
    S.collection.objects.link(o); o.data.materials.append(M)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = seg; d.limit_method = 'ANGLE'
    if o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = False
    return o

def poly(pts, d, M, loc=(0, 0, 0), rot=(0, 0, 0), bev=.06):
    n = len(pts); v = [(x, -d / 2, z) for x, z in pts] + [(x, d / 2, z) for x, z in pts]
    f = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); me.update()
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('p', me); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return add(o, M, bev)

def caja(w, d, h, M, loc, rot=(0, 0, 0), bev=.08):
    return poly([(-w/2, 0), (w/2, 0), (w/2, h), (-w/2, h)], d, M, loc, rot, bev)

def esfera(r, M, loc):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=r, location=loc)
    o = bpy.context.object; o.data.materials.append(M)
    for p in o.data.polygons: p.use_smooth = True
    return o

def cil(r, h, M, loc, rot=(0, 0, 0), bev=.03):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=r, depth=h, location=loc, rotation=[math.radians(a) for a in rot])
    o = bpy.context.object; o.data.materials.append(M)
    d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = 4; d.limit_method = 'ANGLE'
    for p in o.data.polygons: p.use_smooth = True
    w = o.modifiers.new('w', 'WEIGHTED_NORMAL')
    return o

def aro(R, r, M, loc, rot):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=72, minor_segments=24, location=loc, rotation=[math.radians(a) for a in rot])
    o = bpy.context.object; o.data.materials.append(M)
    for p in o.data.polygons: p.use_smooth = True
    return o

def texto(t, alto, ext, M, loc, rot=(0, 0, 0), bev=.03, ancho=None, al='CENTER', esp=1):
    c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.font = F9; c.size = alto / .7; c.extrude = ext / 2; c.bevel_depth = bev; c.bevel_resolution = 5
    c.resolution_u = 24; c.align_x = al; c.space_character = esp
    o = bpy.data.objects.new('t', c); S.collection.objects.link(o); c.materials.append(M)
    o.location = loc; o.rotation_euler = [math.radians(90 + rot[0]), math.radians(rot[1]), math.radians(rot[2])]
    if ancho:
        bpy.context.view_layer.update(); o.scale[0] = ancho / o.dimensions.x
    return o

def grupo(obs, loc, rot):
    e = bpy.data.objects.new('g', None); S.collection.objects.link(e)
    for o in obs: o.parent = e
    e.location = loc; e.rotation_euler = [math.radians(a) for a in rot]; return e

def fondo(M, piso, y=9, r=5):
    # ciclorama: piso, curva y pared en una sola malla
    p = [(-24, piso)] + [(y - r + r * math.sin(a), piso + r - r * math.cos(a)) for a in [i * math.pi / 2 / 32 for i in range(33)]] + [(y, 60)]
    v = [(x, a, b) for a, b in p for x in (-60, 60)]
    me = bpy.data.meshes.new('f'); me.from_pydata(v, [], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(len(p) - 1)])
    o = bpy.data.objects.new('f', me); S.collection.objects.link(o); me.materials.append(M)
    for q in me.polygons: q.use_smooth = True

def luz(loc, a, tam, e, col='#ffffff', tz=5):
    L = bpy.data.lights.new('l', 'AREA'); L.energy = e; L.size = tam; L.color = lin(col)[:3]
    o = bpy.data.objects.new('l', L); S.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(a) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def camara(sube=4, lente=85):
    c = bpy.data.cameras.new('c'); c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.lens = lente
    o = bpy.data.objects.new('c', c); S.collection.objects.link(o); o.location = (0, -11.25 * lente / 36, 5.625 + sube)
    o.rotation_euler = (math.radians(90), 0, 0); c.shift_y = -sube / 11.25; S.camera = o

def mundo(h, f):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = lin(h); b.inputs[1].default_value = f

AZ, MA, BL, CI = '#0b0b9a', '#00102e', '#ffffff', '#b4c4ff'
B1 = [(72, 0), (157, 224), (128, 224), (57, 39)]; B2 = [(145, 0), (231, 224), (202, 224), (130, 39)]
def barra(B, e, d, M, bev=.07):
    return poly([((x - 144) * e, (224 - y) * e) for x, y in B], d, M, bev=bev)

if esc == 'abril':
    fondo(mat('#1414c4', .55, coat=0), 2.55); camara(4.2); mundo('#3a48ff', .35)
    blanco, azul, marino, cromo = mat('#f6f8ff', .28), mat(AZ, .2), mat(MA, .15), mat('#dfe6ff', .12, 1)
    hoja = mat('#e9eefc', .5, coat=0)
    # calendario
    p = [caja(4.9, 1.1, 4.5, marino, (0, 0, 0), bev=.2)]
    for i in range(5): p.append(caja(4.62, .035, 3.2, hoja if i % 2 else blanco, (.012 * i, -.58 - i * .05, .14 - i * .012), bev=.012))
    p.append(caja(4.9, 1.45, 1.05, azul, (0, -.08, 3.45), bev=.16))
    p.append(texto('__MES__', .46, .1, blanco, (0, -.83, 3.74), esp=1.14))
    p.append(texto('15', 2.3, .3, azul, (0, -.98, .5), bev=.05, esp=.93))
    for x in (-1.55, 1.55): p += [aro(.36, .085, cromo, (x, -.35, 4.55), (0, 90, 0))]
    grupo(p, (-.6, .2, 2.55), (0, 0, 13)).scale = (.92, .92, .9)
    # escultura del logo
    g = [barra(B1, .0185, .8, blanco), barra(B2, .0185, .8, blanco)]
    grupo(g, (2.5, 3.2, 2.55), (0, 0, -6))
    esfera(.82, marino, (3.05, -.9, 2.55 + .82))
    luz((-9, -11, 15), (0, 0, 5), 7, 2300); luz((10, -5, 9), (1, 0, 4), 5, 900, '#a9b8ff'); luz((0, 5, 16), (0, 3, 3), 9, 700)

if esc == 'carta':
    fondo(mat('#dbe4fb', .6, coat=0), 2.35, 10); camara(3.6); mundo('#cfdcff', .75)
    azul, azul2, blanco, marino = mat(AZ, .32, coat=.3), mat('#1a1ac0', .32, coat=.3), mat('#ffffff', .5, coat=0), mat(MA, .12)
    linea = mat('#b9c6e6', .5, coat=0); tinta = mat(AZ, .4, coat=0)
    W, H = 6.0, 3.7
    p = [caja(W, .06, H, mat('#07076e', .4), (0, .25, 0), bev=.05),
         poly([(-W/2, 0), (W/2, 0), (.35, 2.1), (-.35, 2.1)], .06, azul2, (0, .33, H - .02), (-16, 0, 0), .05)]
    # carta
    p += [caja(5.2, .05, 5.0, blanco, (0, .06, .7), bev=.03)]
    y = -.0
    p += [caja(1.5, .03, .26, tinta, (-1.55, .02, 5.05), bev=.01)]
    for i, w in enumerate((4.2, 4.2, 3.4, 4.2, 2.6)): p.append(caja(w, .03, .12, linea, (-(4.2 - w) / 2 - .1, .02, 4.55 - i * .32), bev=.01))
    # bolsillo
    p += [poly([(-W/2, 0), (0, 2.0), (-W/2, H)], .07, azul, (0, -.1, 0), bev=.03), poly([(W/2, 0), (W/2, H), (0, 2.0)], .07, azul, (0, -.1, 0), bev=.03),
          poly([(-W/2, 0), (W/2, 0), (.3, 2.3), (-.3, 2.3)], .08, azul2, (0, -.22, 0), bev=.05)]
    # sello: punto del logo con visto
    p += [cil(.82, .2, marino, (1.75, -.42, 1.35), (90, 0, 0), .06)]
    v = [(-.42, .02), (-.27, .17), (-.1, 0), (.3, .42), (.45, .27), (-.1, -.3)]
    p += [poly(v, .1, blanco, (1.75, -.56, 1.32), bev=.03)]
    grupo(p, (.1, 0, 2.6), (-7, 5, -14)).scale = (.86, .86, .86)
    esfera(.5, marino, (-3.45, -.4, 5.6)); esfera(.22, azul, (-3.0, -1.2, 4.35))
    g = [barra(B1, .0085, .4, azul, .04), barra(B2, .0085, .4, azul, .04)]; grupo(g, (3.3, .8, 2.35), (0, 0, -20))
    luz((-8, -9, 16), (0, 0, 5), 7, 1500); luz((10, -8, 8), (0, 0, 5), 6, 420, '#c9d4ff')

if esc == 'mil':
    fondo(mat('#000f33', .75, coat=0), 5.2, 9, 4); camara(2.4); mundo('#0b1a6a', .5)
    azul = mat('#1616d6', .16, coat=1)
    ang = (9, -5, 6, -8)
    for i, (c, x) in enumerate(zip('1099', (-2.95, -1.15, .88, 2.88))):
        texto(c, 2.95, 1.1, azul, (x, .3 * (i % 2), 5.28), (0, 0, ang[i]), .09)
    luz((-9, -9, 15), (0, 0, 6), 6, 2100); luz((9, -7, 8), (0, 0, 7), 4, 1300, '#8fa4ff'); luz((0, 4, 15), (0, 1, 6), 7, 900, '#7f94ff')

if esc == 'torres':
    fondo(mat('#e6ecfb', .6, coat=0), 2.6, 9); camara(2.6); mundo('#d5e0ff', .7)
    M = [mat('#5a6cf0', .22), mat('#1b1bc4', .2), mat(MA, .16)]; blanco = mat('#ffffff', .3)
    for i, (t, x, h) in enumerate((('LLC', -2.72, 3.5), ('S-Corp', 0, 4.65), ('C-Corp', 2.72, 5.8))):
        w = 2.5
        o = [poly([(-w/2, 0), (w/2, 0), (w/2, h - .95), (-w/2, h)], 2.2, M[i], bev=.1), texto(t, .5 if i else .66, .12, blanco, (0, -1.13, h - 1.75), bev=.015)]
        grupo(o, (x, .6 * i, 2.6), (0, 0, 0))
    luz((-10, -10, 15), (0, 0, 5), 7, 1700); luz((9, -6, 10), (0, 0, 5), 5, 380, '#cbd6ff')

if esc == 'itin':
    fondo(mat('#d3defb', .6, coat=0), 4.1, 9, 4); camara(2.4); mundo('#cfdcff', .7)
    azul = mat('#0d0db0', .2, coat=1)
    for i, (c, x) in enumerate(zip('ITIN', (-3.35, -1.65, .06, 2.0))): texto(c, 3.35, .9, azul, (x, .25 * (i % 2), 4.18), (0, 0, (4, -2, 3, -4)[i]), .07)
    esfera(.5, mat(MA, .12), (3.45, -2.4, 4.6))
    luz((-9, -10, 15), (0, 0, 6), 6, 1700); luz((9, -7, 9), (0, 0, 6), 5, 420, '#c9d4ff')

if esc == 'familia':
    fondo(mat('#1212b4', .5, coat=0), 1.2, 7, 5); camara(3); mundo('#2a38ff', .4)
    g = [barra(B1, .036, 1.2, mat('#2f3df0', .22)), barra(B2, .036, 1.2, mat('#2f3df0', .22))]; grupo(g, (.9, 2.6, 1.2), (0, 0, -5))
    esfera(1.25, mat('#ffffff', .25), (-3.0, 1.2, 4.0)); esfera(.42, mat(MA, .12), (3.4, -.6, 6.3))
    luz((-9, -11, 16), (0, 0, 5), 7, 2200); luz((10, -6, 9), (1, 0, 5), 5, 900, '#a9b8ff')

if 'abril' == esc:
    for o in bpy.data.objects:
        if o.type == 'FONT' and o.data.body == '__MES__': o.data.body = os.environ.get('MES', 'ABRIL')
S.render.engine = 'CYCLES'; S.cycles.samples = ms; S.cycles.use_denoising = True; S.cycles.max_bounces = 6
S.render.resolution_x = int(2625 * k); S.render.resolution_y = int(3375 * k); S.view_settings.view_transform = 'Standard'
S.render.image_settings.file_format = 'PNG'; S.render.filepath = out
bpy.ops.render.render(write_still=True)
