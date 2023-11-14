export const peaShooter = {
  idle: ['/plants/peaShooter/idle/idle_00.png', '/plants/peaShooter/idle/idle_01.png', '/plants/peaShooter/idle/idle_02.png', '/plants/peaShooter/idle/idle_03.png', '/plants/peaShooter/idle/idle_04.png', '/plants/peaShooter/idle/idle_05.png', '/plants/peaShooter/idle/idle_06.png', '/plants/peaShooter/idle/idle_07.png'],
  attack: ['/plants/peaShooter/attack/attack_00.png', '/plants/peaShooter/attack/attack_01.png', '/plants/peaShooter/attack/attack_02.png', '/plants/peaShooter/attack/attack_03.png', '/plants/peaShooter/attack/attack_04.png', '/plants/peaShooter/attack/attack_05.png', '/plants/peaShooter/attack/attack_06.png', '/plants/peaShooter/attack/attack_07.png'],
  injuried: [],
  die: [],
}

export const peaBullet = {
  idle: ['/bullet/pea/idle/bullet.png'],
  attack: ['/bullet/pea/idle/bullet_hit.png'],
  injuried: [],
  die: [],
}

export const mapAniations: Record<string, AnimationPath> = {
  peaShooter,
  peaBullet,
}
