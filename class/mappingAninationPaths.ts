export const peaShooter = {
  idle: ['/plants/peaShooter/idle/idle_00.png', '/plants/peaShooter/idle/idle_01.png', '/plants/peaShooter/idle/idle_02.png', '/plants/peaShooter/idle/idle_03.png', '/plants/peaShooter/idle/idle_04.png', '/plants/peaShooter/idle/idle_05.png', '/plants/peaShooter/idle/idle_06.png', '/plants/peaShooter/idle/idle_07.png'],
  attack: ['/plants/peaShooter/attack/attack_00.png', '/plants/peaShooter/attack/attack_01.png', '/plants/peaShooter/attack/attack_02.png', '/plants/peaShooter/attack/attack_03.png', '/plants/peaShooter/attack/attack_04.png', '/plants/peaShooter/attack/attack_05.png', '/plants/peaShooter/attack/attack_06.png', '/plants/peaShooter/attack/attack_07.png'],
  injuried: [],
  die: [],
}

export const peaBullet = {
  idle: ['/bullet/pea/idle/bullet.png'],
  attack: ['/bullet/pea/attack/bullet_hit.png'],
  injuried: [],
  die: [],
}
export const commonZombie = {
  idle: ['/zombie/commonZombie/idle/idle_00.png', '/zombie/commonZombie/idle/idle_01.png', '/zombie/commonZombie/idle/idle_02.png', '/zombie/commonZombie/idle/idle_03.png', '/zombie/commonZombie/idle/idle_04.png', '/zombie/commonZombie/idle/idle_05.png', '/zombie/commonZombie/idle/idle_06.png', '/zombie/commonZombie/idle/idle_07.png', '/zombie/commonZombie/idle/idle_08.png', '/zombie/commonZombie/idle/idle_09.png', '/zombie/commonZombie/idle/idle_10.png', '/zombie/commonZombie/idle/idle_11.png', '/zombie/commonZombie/idle/idle_12.png', '/zombie/commonZombie/idle/idle_13.png', '/zombie/commonZombie/idle/idle_14.png', '/zombie/commonZombie/idle/idle_15.png', '/zombie/commonZombie/idle/idle_16.png', '/zombie/commonZombie/idle/idle_17.png', '/zombie/commonZombie/idle/idle_18.png', '/zombie/commonZombie/idle/idle_19.png', '/zombie/commonZombie/idle/idle_20.png', '/zombie/commonZombie/idle/idle_21.png', '/zombie/commonZombie/idle/idle_22.png', '/zombie/commonZombie/idle/idle_23.png', '/zombie/commonZombie/idle/idle_24.png', '/zombie/commonZombie/idle/idle_25.png', '/zombie/commonZombie/idle/idle_26.png', '/zombie/commonZombie/idle/idle_27.png', '/zombie/commonZombie/idle/idle_28.png', '/zombie/commonZombie/idle/idle_29.png', '/zombie/commonZombie/idle/idle_30.png'],
  attack: [],
  injuried: [],
  die: [],
}

export const mapAniations: Record<string, AnimationPath> = {
  peaShooter,
  peaBullet,
  commonZombie,
}
