// Each day is listed explicitly so every video and resource has its own unique placeholder link.
// Replace any placeholder URL later with the real Google Drive link for that item.

const daysData = [
  {
    id: 1,
    dayNumber: 1,
    title: 'Day 1 Learning Module',
    videos: [
      { id: '1-1', title: 'Day 1 - Video 1', link: 'https://drive.google.com/file/d/1vnnmhg9f2VcCSflC3QZYnA3hRmGYqKwu/view?usp=drive_link' },
      { id: '1-2', title: 'Day 1 - Video 2', link: 'https://drive.google.com/file/d/1z3WDBghN2nkEP0Qck2UOkvvDNeeP9_6a/view?usp=drive_link' },
      { id: '1-3', title: 'Day 1 - Video 3', link: 'https://drive.google.com/file/d/1DXASGo2MqPf1WoRJSjIYrITHJzEgWRfe/view?usp=drive_link' },
      { id: '1-4', title: 'Day 1 - Video 4', link: 'https://drive.google.com/file/d/16cFLZut-mAtZXUsfqNULFziGHzG7KYSP/view?usp=drive_link' },
      { id: '1-5', title: 'Day 1 - Video 5', link: 'https://drive.google.com/file/d/1PgwxMHAxEdSa_CmuPdayXu41bUwzNlSf/view?usp=drive_link' },
      { id: '1-6', title: 'Day 1 - Video 6', link: 'https://drive.google.com/file/d/1QjqnO5rjWGgpb2kbGA5GYH-oeD7Rribt/view?usp=drive_link' }

    ],
    resources: [
      { id: '1-pdf-1', type: 'PDF', title: 'Day 1 - PDF 1', link: 'https://drive.google.com/file/d/1TAXbLH2f9SnGn92HpQQAA7dAL0K8tQ15/view?usp=drive_link' }

    ],
  },
  {
    id: 2,
    dayNumber: 2,
    title: 'Day 2 Learning Module',
    videos: [
      { id: '2-1', title: 'Day 2 - Video 1', link: 'https://drive.google.com/file/d/1Q11dWwcibJXD3wWbOR9se7gLTUp0Y-5b/view?usp=drive_link' },
      { id: '2-2', title: 'Day 2 - Video 2', link: 'https://drive.google.com/file/d/1Y7XmRzS34XQCPAfaYDmoggIjS307UCEe/view?usp=drive_link' },
      { id: '2-3', title: 'Day 2 - Video 3', link: 'https://drive.google.com/file/d/11i4TjHkaf5HBbv4g_yHMQ4q0SLVaYFT-/view?usp=drive_link' },
      { id: '2-4', title: 'Day 2 - Video 4', link: 'https://drive.google.com/file/d/1z1_nxvl-64yVGuX4SOkzn0UVqfTPnIcj/view?usp=drive_link' },
      { id: '2-5', title: 'Day 2 - Video 5', link: 'https://drive.google.com/file/d/1BOE-u1RGfxEzWqu1yvLCdeODnHcMuVv7/view?usp=drive_link' },
      { id: '2-6', title: 'Day 2 - Video 6', link: 'https://drive.google.com/file/d/1PtIwu58SrmWO9s4mqUSkwkqMXdv0Ba3T/view?usp=drive_link' },
      { id: '2-7', title: 'Day 2 - Video 7', link: 'https://drive.google.com/file/d/1FGyVsYxMOHcOjZH9xUq9j0hVe8TmNcDs/view?usp=drive_link' },
      { id: '2-8', title: 'Day 2 - Video 8', link: 'https://drive.google.com/file/d/1hhASNSYDSOPqaRXZkjd9lpVFiDF0hpaz/view?usp=drive_link' },
      { id: '2-9', title: 'Day 2 - Video 9', link: 'https://drive.google.com/file/d/1o2uxZV9PjalgAU9-hSC2Qi8CL9OFp-zF/view?usp=drive_link' },
      { id: '2-10', title: 'Day 2 - Video 10', link: 'https://drive.google.com/file/d/1Ln4qxJBfR32FpcRH3IoqSHn0pb5ljyFU/view?usp=drive_link' },
      { id: '2-11', title: 'Day 2 - Video 11', link: 'https://drive.google.com/file/d/1GdvbLIrHoWnbpaB7V3Sr8Tzg58po5GB1/view?usp=drive_link' },
      { id: '2-12', title: 'Day 2 - Video 12', link: 'https://drive.google.com/file/d/1499oMDX79Oj0ZkHYqJHG-cCojm-SHnL3/view?usp=drive_link' },
      { id: '2-13', title: 'Day 2 - Video 13', link: 'https://drive.google.com/file/d/1jkeetnPsbMvxDqeksiaRDwScCqHxVjEh/view?usp=drive_link' }

    ],
    resources: [
      { id: '2-pdf-1', type: 'PDF', title: 'Day 2 - PDF 1', link: 'https://drive.google.com/file/d/10l9FLhCY4eTJl6tUBIh_xgA9BMqGNIrD/view?usp=drive_link' },
      { id: '2-pdf-2', type: 'PDF', title: 'Day 2 - PDF 2', link: 'https://drive.google.com/file/d/1ROyhRGzWoKuT9ZTW3jiF0lyN-FH72IKg/view?usp=drive_link' }
    ],
  },
  {
    id: 3,
    dayNumber: 3,
    title: 'Day 3 Learning Module',
    videos: [
      { id: '3-1', title: 'Day 3 - Video 1', link: 'https://drive.google.com/file/d/1b5cca7tqfxbmYlRGnB6DJR98kf07vj6h/view?usp=drive_link' },
      { id: '3-2', title: 'Day 3 - Video 2', link: 'https://drive.google.com/file/d/169BZXQVoJ17dhXMGWg685Yt4dSccPcvG/view?usp=drive_link' },
      { id: '3-3', title: 'Day 3 - Video 3', link: 'https://drive.google.com/file/d/1gMlxmucQB1eSMgEwmQ1rHJb8Ssaop73b/view?usp=drive_link' },
      { id: '3-4', title: 'Day 3 - Video 4', link: 'https://drive.google.com/file/d/1JlbBZZuG64oJHI8Tuvcimt7tyhGiGt5p/view?usp=drive_link' },
      { id: '3-5', title: 'Day 3 - Video 5', link: 'https://drive.google.com/file/d/1C96ouunPpJwfu-cN7G-ebtNHddxvICZ-/view?usp=drive_link' },
      { id: '3-6', title: 'Day 3 - Video 6', link: 'https://drive.google.com/file/d/1x0GybnrDxenU78MtH6agEyqNPMmgC9ls/view?usp=drive_link' },
      { id: '3-7', title: 'Day 3 - Video 7', link: 'https://drive.google.com/file/d/1Maot4dZoOtfnjLb-6plJDRu86AP3dhtX/view?usp=drive_link' },
      { id: '3-8', title: 'Day 3 - Video 8', link: 'https://drive.google.com/file/d/1uvnOs_WRaqoHhkqgcVg54Kei0bWbymQ8/view?usp=drive_link' },
      { id: '3-9', title: 'Day 3 - Video 9', link: 'https://drive.google.com/file/d/1jsxpha46H2-4RpZhbTtp30I-jaQA7dYV/view?usp=drive_link' },
      { id: '3-10', title: 'Day 3 - Video 10', link: 'https://drive.google.com/file/d/1tWDr0Hh4QXsqa1kLfAy1g-woV7vMPbpP/view?usp=drive_link' },
      { id: '3-11', title: 'Day 3 - Video 11', link: 'https://drive.google.com/file/d/1vjz5v8HIuYWXuYjhgK8XaDyWJUOblWnp/view?usp=drive_link' },
      { id: '3-12', title: 'Day 3 - Video 12', link: 'https://drive.google.com/file/d/1xFybwwN7qQMnpB9Ses5bvb2DjFFDmr_y/view?usp=drive_link' },
      { id: '3-13', title: 'Day 3 - Video 13', link: 'https://drive.google.com/file/d/1U-WncCmDwDWT445rQFlOEvGw1FFuNiPE/view?usp=drive_link' },
      { id: '3-14', title: 'Day 3 - Video 14', link: 'https://drive.google.com/file/d/19JgQNzDRPsPM8oRpTYXIfkZ_r3uNbqRQ/view?usp=drive_link' },
      { id: '3-15', title: 'Day 3 - Video 15', link: 'https://drive.google.com/file/d/1B-4Nuz-hU58NFSOpU-sS0iLraOqMPi_B/view?usp=drive_link' },
      { id: '3-16', title: 'Day 3 - Video 16', link: 'https://drive.google.com/file/d/1Csol5rs99AqwLffhtekV09Vf5boFKvSl/view?usp=drive_link' },
      { id: '3-17', title: 'Day 3 - Video 17', link: 'https://drive.google.com/file/d/1yxEW8wTIWVnMmtihcxTpUhBeAq_NZmGT/view?usp=drive_link' },
      { id: '3-18', title: 'Day 3 - Video 18', link: 'https://drive.google.com/file/d/1Oxj2RKaYV0CE88uBnYtnf14DLY3uNN5Q/view?usp=drive_link' }

    ],
    resources: [
      { id: '3-pdf-1', type: 'PDF', title: 'Day 3 - PDF 1', link: 'https://drive.google.com/file/d/1kyxfxf0orOWz-TgrEkToxKZpbTNVBzKV/view?usp=drive_link' },
      { id: '3-pdf-2', type: 'PDF', title: 'Day 3 - PDF 2', link: 'https://drive.google.com/file/d/119wMPWl2cdIqSgoxfa7I_T0ydbpbkUAT/view?usp=drive_link' }
    ],
  },
  {
    id: 4,
    dayNumber: 4,
    title: 'Day 4 Learning Module',
    videos: [
      { id: '4-1', title: 'Day 4 - Video 1', link: 'https://drive.google.com/file/d/1kdlYA4aeYIONlWZD6h_C3bT6BKoBFIku/view?usp=drive_link' },
      { id: '4-2', title: 'Day 4 - Video 2', link: 'https://drive.google.com/file/d/1ocyI2AJZu2qdXHHNXcm75BNwAruQebcZ/view?usp=drive_link' },
      { id: '4-3', title: 'Day 4 - Video 3', link: 'https://drive.google.com/file/d/1JpkYgpdLFJp5k6W9LbwFGphnQR8UYhXK/view?usp=drive_link' },
      { id: '4-4', title: 'Day 4 - Video 4', link: 'https://drive.google.com/file/d/1di-A45HhVIfRKdRGhvCNwiguabJ0oAZO/view?usp=drive_link' },
      { id: '4-5', title: 'Day 4 - Video 5', link: 'https://drive.google.com/file/d/1zDuyx5wPoLpD6vgyDIsWNoB0eWFXACWb/view?usp=drive_link' },
      { id: '4-6', title: 'Day 4 - Video 6', link: 'https://drive.google.com/file/d/1EQaCiDJ8NW1pZCzV86HxS5U2aVFR4U6s/view?usp=drive_link' },
      { id: '4-7', title: 'Day 4 - Video 7', link: 'https://drive.google.com/file/d/10q-AS0BWDU7rJrBr5FQfart2FbAYRFOw/view?usp=drive_link' },
      { id: '4-8', title: 'Day 4 - Video 8', link: 'https://drive.google.com/file/d/1SZ0UR2isJopEuRpdUhzPuLb0vt6Haemq/view?usp=drive_link' },
      { id: '4-9', title: 'Day 4 - Video 9', link: 'https://drive.google.com/file/d/1Ne1nIrpo9nUTu_slZsCoOxD8pWPUvzAT/view?usp=drive_link' },
      { id: '4-10', title: 'Day 4 - Video 10', link: 'https://drive.google.com/file/d/1WJbAkpE9HZwyT-O9rNjDiQcShKinLLkE/view?usp=drive_link' },
      { id: '4-11', title: 'Day 4 - Video 11', link: 'https://drive.google.com/file/d/1Uem9-dobIPJpcCpraUGfLQQu0ATnnycd/view?usp=drive_link' },
      { id: '4-12', title: 'Day 4 - Video 12', link: 'https://drive.google.com/file/d/15N2Y0yDHRuvo5ZaSERT5jr9WIUzWOihR/view?usp=drive_link' },
      { id: '4-13', title: 'Day 4 - Video 13', link: 'https://drive.google.com/file/d/1MZ2VOiZtz24TCChThpeBiFeZgVvIwzFj/view?usp=drive_link' },
      { id: '4-14', title: 'Day 4 - Video 14', link: 'https://drive.google.com/file/d/1f5R9IYCIN3H-a4Ql-XnkzVSXmDhKej9q/view?usp=drive_link' }

    ],
    resources: [
      { id: '4-pdf-1', type: 'PDF', title: 'Day 4 - PDF 1', link: 'https://drive.google.com/file/d/1f0yi-pkls4L3SdBBbapBo2uCPYpPfDd1/view?usp=drive_link' }

    ],
  },
  {
    id: 5,
    dayNumber: 5,
    title: 'Day 5 Learning Module',
    videos: [
      { id: '5-1', title: 'Day 5 - Video 1', link: 'https://drive.google.com/file/d/1OvpjUS5fdgsuQY-Nf0vX3d38MXIyp2H_/view?usp=drive_link' },
      { id: '5-2', title: 'Day 5 - Video 2', link: 'https://drive.google.com/file/d/14YrriB7EVI7CHN5w1pcO4ilg9WjotAWY/view?usp=drive_link' },
      { id: '5-3', title: 'Day 5 - Video 3', link: 'https://drive.google.com/file/d/1QYkCODaZFewmwK6oBLQ8_EeDnoh-dNGU/view?usp=drive_link' },
      { id: '5-4', title: 'Day 5 - Video 4', link: 'https://drive.google.com/file/d/1pGpMi13PExErQQvCrXyCFZ1bag69jvl4/view?usp=drive_link' },
      { id: '5-5', title: 'Day 5 - Video 5', link: 'https://drive.google.com/file/d/1y6kZ2WxeZunSPES-A6vaQpgRby0VrwyP/view?usp=drive_link' },
      { id: '5-6', title: 'Day 5 - Video 6', link: 'https://drive.google.com/file/d/1_AK4NJbf5Skj2nTMXOFwBMRvSRtDHv_w/view?usp=drive_link' },
      { id: '5-7', title: 'Day 5 - Video 7', link: 'https://drive.google.com/file/d/14ssxX2rpoCVx2Qu91Wf-85OBM3hzh9J6/view?usp=drive_link' },
      { id: '5-8', title: 'Day 5 - Video 8', link: 'https://drive.google.com/file/d/1k65_cNLn_6r_hX1YiyP8ilzE6x8KNPon/view?usp=drive_link' },
      { id: '5-9', title: 'Day 5 - Video 9', link: 'https://drive.google.com/file/d/1joMDUCmRpKzVPCCqmBqzccfWCROcdBxu/view?usp=drive_link' },
      { id: '5-10', title: 'Day 5 - Video 10', link: 'https://drive.google.com/file/d/1_yDoLIVadiatI4vDUfaNFWWyywlPXtrc/view?usp=drive_link' },
      { id: '5-11', title: 'Day 5 - Video 11', link: 'https://drive.google.com/file/d/1trQIbPTWtccB0GQoZHlmGEXxdMnx_0Vq/view?usp=drive_link' },
      { id: '5-12', title: 'Day 5 - Video 12', link: 'https://drive.google.com/file/d/1qGT3MJoXWidUAR6YwW5W-esg2LNhCwfi/view?usp=drive_link' },
      { id: '5-13', title: 'Day 5 - Video 13', link: 'https://drive.google.com/file/d/1J5fgv2yuvAEroa7UB0KjZdPu1QUZyv2J/view?usp=drive_link' },
      { id: '5-14', title: 'Day 5 - Video 14', link: 'https://drive.google.com/file/d/193zDEpUeaOUkf1opXKagPs3bxqwWOCWP/view?usp=drive_link' },
      { id: '5-15', title: 'Day 5 - Video 15', link: 'https://drive.google.com/file/d/1FkNxS7xCJ6N6KeWNWdkitxuJdCO38R4x/view?usp=drive_link' },
      { id: '5-16', title: 'Day 5 - Video 16', link: 'https://drive.google.com/file/d/1qSaUkjIvGbhV1YglM6TvA33Vp4Fjt2FX/view?usp=drive_link' }

    ],
    resources: [
      { id: '5-pdf-1', type: 'Img', title: 'Day 5 - Img 1', link: 'https://drive.google.com/file/d/1KXrrSoVQ19ypWpy7-ZGlYvYR-j_2gRLg/view?usp=drive_link' },
      { id: '5-pdf-2', type: 'PDF', title: 'Day 5 - PDF 1', link: 'https://drive.google.com/file/d/1Rl29r_Q1a6bU1bgeO97KfHzlyATzVTmG/view?usp=drive_link' }

    ],
  },
  {
    id: 6,
    dayNumber: 6,
    title: 'Day 6 Learning Module',
    videos: [
      { id: '6-1', title: 'Day 6 - Video 1', link: 'https://drive.google.com/file/d/1wcJkXXzw1JMZD4KLRqnUOvJUz5TO1Da_/view?usp=drive_link' },
      { id: '6-2', title: 'Day 6 - Video 2', link: 'https://drive.google.com/file/d/11BR9pOPWn4poj7K247f1RqFV-y2o0uUO/view?usp=drive_link' },
      { id: '6-3', title: 'Day 6 - Video 3', link: 'https://drive.google.com/file/d/1t1d8CE4xlZAYEn4GADk0P8R6L32x3E8A/view?usp=drive_link' },
      { id: '6-4', title: 'Day 6 - Video 4', link: 'https://drive.google.com/file/d/1dyIiTAXvynm41qZiVTapbxzoSKzaX9q1/view?usp=drive_link' },
      { id: '6-5', title: 'Day 6 - Video 5', link: 'https://drive.google.com/file/d/1Fi5NK4lsBLZakFcf2Ri-bfwLT-sG6THC/view?usp=drive_link' },
      { id: '6-6', title: 'Day 6 - Video 6', link: 'https://drive.google.com/file/d/1i-oCuvIwEpwknm-iWFMvFAIVw-XzI8h6/view?usp=drive_link' },
      { id: '6-7', title: 'Day 6 - Video 7', link: 'https://drive.google.com/file/d/1AFi-PTsMDwbv4VxqHtkz35AF7dVeM__Q/view?usp=drive_link' },
      { id: '6-8', title: 'Day 6 - Video 8', link: 'https://drive.google.com/file/d/1EhgvA9K3GTsjRNTjao6yzlJHsDtW-62e/view?usp=drive_link' },
      { id: '6-9', title: 'Day 6 - Video 9', link: 'https://drive.google.com/file/d/1u80TEtKyUDCRZWQmPQOQtxVbMHis0WF8/view?usp=drive_link' },
      { id: '6-10', title: 'Day 6 - Video 10', link: 'https://drive.google.com/file/d/1gxxJ6ZHjbBSq2uT1yUVRkHo4J7-iuewO/view?usp=drive_link' }

    ],
    resources: [
      { id: '6-pdf-1', type: 'Img', title: 'Day 6 - Img 1', link: 'https://drive.google.com/file/d/1D2X-UtRahdgzcLQJO2B1jU6nbT3KSay9/view?usp=drive_link' },
      { id: '6-pdf-2', type: 'PDF', title: 'Day 6 - PDF 2', link: 'https://drive.google.com/file/d/1DUbbLQ10A_PT65zfBe8Eniqj80HhJKC6/view?usp=drive_link' }

    ],
  },
  {
    id: 7,
    dayNumber: 7,
    title: 'Day 7 Learning Module',
    videos: [
      { id: '7-1', title: 'Day 7 - Video 1', link: 'https://drive.google.com/file/d/1590iPMBSdwQwrAMOSOSZopN_cIupT21K/view?usp=drive_link' },
      { id: '7-2', title: 'Day 7 - Video 2', link: 'https://drive.google.com/file/d/1jfzJ_oii1_pGuxYpn_edrycw-MQ9skAz/view?usp=drive_link' },
      { id: '7-3', title: 'Day 7 - Video 3', link: 'https://drive.google.com/file/d/1vhcZrB5TfjA9BLo-3TWJJI7oo56zC0dI/view?usp=drive_link' },
      { id: '7-4', title: 'Day 7 - Video 4', link: 'https://drive.google.com/file/d/1ioe_tfIXC7ANfLfyExdVLmDLyhvzBehX/view?usp=drive_link' }

    ],

  },
  {
    id: 8,
    dayNumber: 8,
    title: 'Day 8 Learning Module',
    videos: [
      { id: '8-1', title: 'Day 8 - Video 1', link: 'https://drive.google.com/file/d/124pvShMjFo9kULvdHGnfvtVGEmmNEz78/view?usp=drive_link' },
      { id: '8-2', title: 'Day 8 - Video 2', link: 'https://drive.google.com/file/d/1sb10qB-0YFJNXAiO6-8d2Gb9RUZ_9QCw/view?usp=drive_link' },
      { id: '8-3', title: 'Day 8 - Video 3', link: 'https://drive.google.com/file/d/1Iq6isF7NIwlqOwjJSQO8a-Qx7C3403Wq/view?usp=drive_link' },
      { id: '8-4', title: 'Day 8 - Video 4', link: 'https://drive.google.com/file/d/1rzdWiz_s37eHEMmqo0HWuf93m69FtW8t/view?usp=drive_link' },
      { id: '8-5', title: 'Day 8 - Video 5', link: 'https://drive.google.com/file/d/1KnHZBZN5_75B2D6RnBXi8SfHBnyIe4L7/view?usp=drive_link' },
      { id: '8-6', title: 'Day 8 - Video 6', link: 'https://drive.google.com/file/d/1lY4Ypyp9BFutVblZcgN0m94vaIlafP6_/view?usp=drive_link' }

    ],
  },
  {
    id: 9,
    dayNumber: 9,
    title: 'Day 9 Learning Module',
    videos: [
      { id: '9-1', title: 'Day 9 - Video 1', link: 'https://drive.google.com/file/d/1_rNIKBsR5sL4DRqXJ37SVftqaJh9tRFS/view?usp=drive_link' },
      { id: '9-2', title: 'Day 9 - Video 2', link: 'https://drive.google.com/file/d/14akX8wqLn3UbtB42lL98v0N72_uCDMeu/view?usp=drive_link' },
      { id: '9-3', title: 'Day 9 - Video 3', link: 'https://drive.google.com/file/d/1WNvFDdUYImLUrpmM00trSYsw4-fvTlWh/view?usp=drive_link' },
      { id: '9-4', title: 'Day 9 - Video 4', link: 'https://drive.google.com/file/d/18JX6RpreBPuMXM0oryavq8Cwn19VdUpF/view?usp=drive_link' },
      { id: '9-5', title: 'Day 9 - Video 5', link: 'https://drive.google.com/file/d/1igSjqnymsCnwwzwcLqA3IP1CG8p5wB9A/view?usp=drive_link' },
      { id: '9-6', title: 'Day 9 - Video 6', link: 'https://drive.google.com/file/d/1HUOaFV-JP_b2maOG2mbKL-ggLcDpybrg/view?usp=drive_link' },
      { id: '9-7', title: 'Day 9 - Video 7', link: 'https://drive.google.com/file/d/1rlZ2Dk3jL3gJ0GPyrGrsMHhl6QhkHV4Y/view?usp=drive_link' },
      { id: '9-8', title: 'Day 9 - Video 8', link: 'https://drive.google.com/file/d/1a0Z7oiDYAKp_LR-1s2hm6xyXSiZZ4CMi/view?usp=drive_link' },
      { id: '9-9', title: 'Day 9 - Video 9', link: 'https://drive.google.com/file/d/1-EIrjO2KuciffQnjCPr_o5gA6StOUoPy/view?usp=drive_link' },
      { id: '9-10', title: 'Day 9 - Video 10', link: 'https://drive.google.com/file/d/1BjtQjVJAxOEyi1xdzhunIpHpGVdtZpb5/view?usp=drive_link' },
      { id: '9-11', title: 'Day 9 - Video 11', link: 'https://drive.google.com/file/d/1ghZhRw99w4oAhY-UFRajNJwJMM9GUBon/view?usp=drive_link' },
      { id: '9-12', title: 'Day 9 - Video 12', link: 'https://drive.google.com/file/d/1Ze0bTgomMr123F5VWMBZnyveoXGKUOV2/view?usp=drive_link' },
      { id: '9-13', title: 'Day 9 - Video 13', link: 'https://drive.google.com/file/d/1Z6DzIzAcKungaut7L-BmaVxu1rL9Liyv/view?usp=drive_link' },
      { id: '9-14', title: 'Day 9 - Video 14', link: 'https://drive.google.com/file/d/1jIPFs_421fUGO81mDCxAJP04u7lYPAp2/view?usp=drive_link' },
      { id: '9-15', title: 'Day 9 - Video 15', link: 'https://drive.google.com/file/d/1X5-tr9I3iISLoUIx-LZevprpusnSsWk7/view?usp=drive_link' },
      { id: '9-16', title: 'Day 9 - Video 16', link: 'https://drive.google.com/file/d/1dI6q0nL1W3n42lYpCebXAsYWd72Nb3ze/view?usp=drive_link' },
      { id: '9-17', title: 'Day 9 - Video 17', link: 'https://drive.google.com/file/d/1hig0kQNjyx4DtRxKCshAaKomz8BtQEEv/view?usp=drive_link' },
      { id: '9-18', title: 'Day 9 - Video 18', link: 'https://drive.google.com/file/d/1-lb2J7n_qjExaWcmFj0iOz0z1D4SaYVo/view?usp=drive_link' }

    ],
    resources: [
      { id: '9-pdf-1', type: 'ipynb', title: 'Day 9 - Jupyter Notebook', link: 'https://drive.google.com/file/d/1N9-6fCdx3PE1n58Mhk7b1xYbopRvciWV/view?usp=drive_link' },
      { id: '9-pdf-2', type: 'PDF', title: 'Day 9 - PDF 1', link: 'https://drive.google.com/file/d/1z5ed1UmVBOfGJiwWSeEA58Ua30ofqMUV/view?usp=drive_link' },
      { id: '9-pdf-3', type: 'Img', title: 'Day 9 - Img', link: 'https://drive.google.com/file/d/1bUl-rLR8Q2uBEnjDGX4t9PebUJ8mRRI7/view?usp=drive_link' }

    ],
  },
  {
    id: 10,
    dayNumber: 10,
    title: 'Day 10 Learning Module',
    videos: [
      { id: '10-1', title: 'Day 10 - Video 1', link: 'https://drive.google.com/file/d/14ENQ8ALRwbvyBeJFuQKVaeUo0IGPs_QX/view?usp=drive_link' },
      { id: '10-2', title: 'Day 10 - Video 2', link: 'https://drive.google.com/file/d/1CFKvubslxPtMMsgkLpEid4Ua6BwZIDSg/view?usp=drive_link' },
      { id: '10-3', title: 'Day 10 - Video 3', link: 'https://drive.google.com/file/d/1-6fYOqnir4admW7eBndXkXGpkieyqPq0/view?usp=drive_link' },
      { id: '10-4', title: 'Day 10 - Video 4', link: 'https://drive.google.com/file/d/1OnRrrNwM4Caed2T08EdbG9jbYhekf8O_/view?usp=drive_link' },
      { id: '10-5', title: 'Day 10 - Video 5', link: 'https://drive.google.com/file/d/1twAjtWHiaN9c-3gBJBoTa47kQ2C4wL4q/view?usp=drive_link' },
      { id: '10-6', title: 'Day 10 - Video 6', link: 'https://drive.google.com/file/d/1Zl6sYxSecGxkpb7t44xiOkbek7NXzXTu/view?usp=drive_link' },
      { id: '10-7', title: 'Day 10 - Video 7', link: 'https://drive.google.com/file/d/1bPsnUnUB0DLPGfR9Zye3I_erLBMeTVvA/view?usp=drive_link' },
      { id: '10-8', title: 'Day 10 - Video 8', link: 'https://drive.google.com/file/d/1clWLr48DSq3RDwGwjIOGU97EPuE84QQu/view?usp=drive_link' },
      { id: '10-9', title: 'Day 10 - Video 9', link: 'https://drive.google.com/file/d/14_qTgW3FF_JJ6IKIl30hxec7_21n0Zt9/view?usp=drive_link' },
      { id: '10-10', title: 'Day 10 - Video 10', link: 'https://drive.google.com/file/d/1i_NBICo_rgaEngjoJCTU9jekppD7R8WX/view?usp=drive_link' },
      { id: '10-11', title: 'Day 10 - Video 11', link: 'https://drive.google.com/file/d/1TWgQlSzsnFxDMO9KyWclR5RIliU6nSwy/view?usp=drive_link' },
      { id: '10-12', title: 'Day 10 - Video 12', link: 'https://drive.google.com/file/d/1mIT77fVLRf9eIUprOdlTpxnFthWy7yMV/view?usp=drive_link' },
      { id: '10-13', title: 'Day 10 - Video 13', link: 'https://drive.google.com/file/d/1SXyMmYZP7UYkvPKpTzr9ejrheKRJH70t/view?usp=drive_link' },
      { id: '10-14', title: 'Day 10 - Video 14', link: 'https://drive.google.com/file/d/1xY8DnnBP1b0ttgTCnZos_sNj57fkH75Q/view?usp=drive_link' },
      { id: '10-15', title: 'Day 10 - Video 15', link: 'https://drive.google.com/file/d/129oAl-PvQeqZJb_T0jMSIZwV-nSNXWKA/view?usp=drive_link' },
      { id: '10-16', title: 'Day 10 - Video 16', link: 'https://drive.google.com/file/d/1wjZPvvluAUM5bZYInP8bNcgQQ-8VKJ4A/view?usp=drive_link' }

    ],
    resources: [
      { id: '10-pdf-1', type: 'CSV', title: 'Employee_data', link: 'https://drive.google.com/file/d/1F1EstGUYJHM5Lu9Y972U2Jed9WwDxhzt/view?usp=drive_link' },
      { id: '10-pdf-2', type: 'ipynb', title: 'Jupyter Notebook', link: 'https://drive.google.com/file/d/1Kk2BV-h5N-DBIrR9iacEc0amp76cNssy/view?usp=drive_link' },
      { id: '10-pdf-3', type: 'CSV', title: 'Raw Data', link: 'https://drive.google.com/file/d/1heJFBE18bvNLJZIn9f5Eg6ipk8_36mFW/view?usp=drive_link' }

    ],
  },
  {
    id: 11,
    dayNumber: 11,
    title: 'Day 11 Learning Module',
    videos: [
      { id: '11-1', title: 'Day 11 - Video 1', link: 'https://example.com/day11/video1' },
      { id: '11-2', title: 'Day 11 - Video 2', link: 'https://example.com/day11/video2' },
      { id: '11-3', title: 'Day 11 - Video 3', link: 'https://example.com/day11/video3' },
      { id: '11-4', title: 'Day 11 - Video 4', link: 'https://example.com/day11/video4' },
      { id: '11-5', title: 'Day 11 - Video 5', link: 'https://example.com/day11/video5' },
      { id: '11-6', title: 'Day 11 - Video 6', link: 'https://example.com/day11/video6' },
      { id: '11-7', title: 'Day 11 - Video 7', link: 'https://example.com/day11/video7' },
      { id: '11-8', title: 'Day 11 - Video 8', link: 'https://example.com/day11/video8' },
      { id: '11-9', title: 'Day 11 - Video 9', link: 'https://example.com/day11/video9' },
      { id: '11-10', title: 'Day 11 - Video 10', link: 'https://example.com/day11/video10' },
      { id: '11-11', title: 'Day 11 - Video 11', link: 'https://example.com/day11/video11' },
      { id: '11-12', title: 'Day 11 - Video 12', link: 'https://example.com/day11/video12' },
      { id: '11-13', title: 'Day 11 - Video 13', link: 'https://example.com/day11/video13' },
      { id: '11-14', title: 'Day 11 - Video 14', link: 'https://example.com/day11/video14' },
      { id: '11-15', title: 'Day 11 - Video 15', link: 'https://example.com/day11/video15' },
      { id: '11-16', title: 'Day 11 - Video 16', link: 'https://example.com/day11/video16' },
      { id: '11-17', title: 'Day 11 - Video 17', link: 'https://example.com/day11/video17' },
      { id: '11-18', title: 'Day 11 - Video 18', link: 'https://example.com/day11/video18' },
      { id: '11-19', title: 'Day 11 - Video 19', link: 'https://example.com/day11/video19' },
      { id: '11-20', title: 'Day 11 - Video 20', link: 'https://example.com/day11/video20' }

    ],
    resources: [
      { id: '11-pdf-1', type: 'PDF', title: 'Day 11 - PDF 1', link: 'https://example.com/day11/resource1' },
      { id: '11-pdf-2', type: 'PDF', title: 'Day 11 - PDF 2', link: 'https://example.com/day11/resource2' },
      { id: '11-pdf-3', type: 'PDF', title: 'Day 11 - PDF 3', link: 'https://example.com/day11/resource3' }

    ],
  },
  {
    id: 12,
    dayNumber: 12,
    title: 'Day 12 Learning Module',
    videos: [
      { id: '12-1', title: 'Day 12 - Video 1', link: 'https://example.com/day12/video1' },
      { id: '12-2', title: 'Day 12 - Video 2', link: 'https://example.com/day12/video2' },
      { id: '12-3', title: 'Day 12 - Video 3', link: 'https://example.com/day12/video3' },
      { id: '12-4', title: 'Day 12 - Video 4', link: 'https://example.com/day12/video4' },
      { id: '12-5', title: 'Day 12 - Video 5', link: 'https://example.com/day12/video5' },
      { id: '12-6', title: 'Day 12 - Video 6', link: 'https://example.com/day12/video6' },
      { id: '12-7', title: 'Day 12 - Video 7', link: 'https://example.com/day12/video7' },
      { id: '12-8', title: 'Day 12 - Video 8', link: 'https://example.com/day12/video8' },
      { id: '12-9', title: 'Day 12 - Video 9', link: 'https://example.com/day12/video9' },
      { id: '12-10', title: 'Day 12 - Video 10', link: 'https://example.com/day12/video10' },
      { id: '12-11', title: 'Day 12 - Video 11', link: 'https://example.com/day12/video11' },
      { id: '12-12', title: 'Day 12 - Video 12', link: 'https://example.com/day12/video12' },
      { id: '12-13', title: 'Day 12 - Video 13', link: 'https://example.com/day12/video13' },
      { id: '12-14', title: 'Day 12 - Video 14', link: 'https://example.com/day12/video14' },
      { id: '12-15', title: 'Day 12 - Video 15', link: 'https://example.com/day12/video15' },
      { id: '12-16', title: 'Day 12 - Video 16', link: 'https://example.com/day12/video16' },
      { id: '12-17', title: 'Day 12 - Video 17', link: 'https://example.com/day12/video17' },
      { id: '12-18', title: 'Day 12 - Video 18', link: 'https://example.com/day12/video18' },
      { id: '12-19', title: 'Day 12 - Video 19', link: 'https://example.com/day12/video19' },
      { id: '12-20', title: 'Day 12 - Video 20', link: 'https://example.com/day12/video20' }

    ],
    resources: [
      { id: '12-pdf-1', type: 'PDF', title: 'Day 12 - PDF 1', link: 'https://example.com/day12/resource1' },
      { id: '12-pdf-2', type: 'PDF', title: 'Day 12 - PDF 2', link: 'https://example.com/day12/resource2' },
      { id: '12-pdf-3', type: 'PDF', title: 'Day 12 - PDF 3', link: 'https://example.com/day12/resource3' }

    ],
  },
  {
    id: 13,
    dayNumber: 13,
    title: 'Day 13 Learning Module',
    videos: [
      { id: '13-1', title: 'Day 13 - Video 1', link: 'https://example.com/day13/video1' },
      { id: '13-2', title: 'Day 13 - Video 2', link: 'https://example.com/day13/video2' },
      { id: '13-3', title: 'Day 13 - Video 3', link: 'https://example.com/day13/video3' },
      { id: '13-4', title: 'Day 13 - Video 4', link: 'https://example.com/day13/video4' },
      { id: '13-5', title: 'Day 13 - Video 5', link: 'https://example.com/day13/video5' },
      { id: '13-6', title: 'Day 13 - Video 6', link: 'https://example.com/day13/video6' },
      { id: '13-7', title: 'Day 13 - Video 7', link: 'https://example.com/day13/video7' },
      { id: '13-8', title: 'Day 13 - Video 8', link: 'https://example.com/day13/video8' },
      { id: '13-9', title: 'Day 13 - Video 9', link: 'https://example.com/day13/video9' },
      { id: '13-10', title: 'Day 13 - Video 10', link: 'https://example.com/day13/video10' },
      { id: '13-11', title: 'Day 13 - Video 11', link: 'https://example.com/day13/video11' },
      { id: '13-12', title: 'Day 13 - Video 12', link: 'https://example.com/day13/video12' },
      { id: '13-13', title: 'Day 13 - Video 13', link: 'https://example.com/day13/video13' },
      { id: '13-14', title: 'Day 13 - Video 14', link: 'https://example.com/day13/video14' },
      { id: '13-15', title: 'Day 13 - Video 15', link: 'https://example.com/day13/video15' },
      { id: '13-16', title: 'Day 13 - Video 16', link: 'https://example.com/day13/video16' },
      { id: '13-17', title: 'Day 13 - Video 17', link: 'https://example.com/day13/video17' },
      { id: '13-18', title: 'Day 13 - Video 18', link: 'https://example.com/day13/video18' },
      { id: '13-19', title: 'Day 13 - Video 19', link: 'https://example.com/day13/video19' },
      { id: '13-20', title: 'Day 13 - Video 20', link: 'https://example.com/day13/video20' }

    ],
    resources: [
      { id: '13-pdf-1', type: 'PDF', title: 'Day 13 - PDF 1', link: 'https://example.com/day13/resource1' },
      { id: '13-pdf-2', type: 'PDF', title: 'Day 13 - PDF 2', link: 'https://example.com/day13/resource2' },
      { id: '13-pdf-3', type: 'PDF', title: 'Day 13 - PDF 3', link: 'https://example.com/day13/resource3' }

    ],
  },
  {
    id: 14,
    dayNumber: 14,
    title: 'Day 14 Learning Module',
    videos: [
      { id: '14-1', title: 'Day 14 - Video 1', link: 'https://example.com/day14/video1' },
      { id: '14-2', title: 'Day 14 - Video 2', link: 'https://example.com/day14/video2' },
      { id: '14-3', title: 'Day 14 - Video 3', link: 'https://example.com/day14/video3' },
      { id: '14-4', title: 'Day 14 - Video 4', link: 'https://example.com/day14/video4' },
      { id: '14-5', title: 'Day 14 - Video 5', link: 'https://example.com/day14/video5' },
      { id: '14-6', title: 'Day 14 - Video 6', link: 'https://example.com/day14/video6' },
      { id: '14-7', title: 'Day 14 - Video 7', link: 'https://example.com/day14/video7' },
      { id: '14-8', title: 'Day 14 - Video 8', link: 'https://example.com/day14/video8' },
      { id: '14-9', title: 'Day 14 - Video 9', link: 'https://example.com/day14/video9' },
      { id: '14-10', title: 'Day 14 - Video 10', link: 'https://example.com/day14/video10' },
      { id: '14-11', title: 'Day 14 - Video 11', link: 'https://example.com/day14/video11' },
      { id: '14-12', title: 'Day 14 - Video 12', link: 'https://example.com/day14/video12' },
      { id: '14-13', title: 'Day 14 - Video 13', link: 'https://example.com/day14/video13' },
      { id: '14-14', title: 'Day 14 - Video 14', link: 'https://example.com/day14/video14' },
      { id: '14-15', title: 'Day 14 - Video 15', link: 'https://example.com/day14/video15' },
      { id: '14-16', title: 'Day 14 - Video 16', link: 'https://example.com/day14/video16' },
      { id: '14-17', title: 'Day 14 - Video 17', link: 'https://example.com/day14/video17' },
      { id: '14-18', title: 'Day 14 - Video 18', link: 'https://example.com/day14/video18' },
      { id: '14-19', title: 'Day 14 - Video 19', link: 'https://example.com/day14/video19' },
      { id: '14-20', title: 'Day 14 - Video 20', link: 'https://example.com/day14/video20' }

    ],
    resources: [
      { id: '14-pdf-1', type: 'PDF', title: 'Day 14 - PDF 1', link: 'https://example.com/day14/resource1' },
      { id: '14-pdf-2', type: 'PDF', title: 'Day 14 - PDF 2', link: 'https://example.com/day14/resource2' },
      { id: '14-pdf-3', type: 'PDF', title: 'Day 14 - PDF 3', link: 'https://example.com/day14/resource3' }

    ],
  },
  {
    id: 15,
    dayNumber: 15,
    title: 'Day 15 Learning Module',
    videos: [
      { id: '15-1', title: 'Day 15 - Video 1', link: 'https://example.com/day15/video1' },
      { id: '15-2', title: 'Day 15 - Video 2', link: 'https://example.com/day15/video2' },
      { id: '15-3', title: 'Day 15 - Video 3', link: 'https://example.com/day15/video3' },
      { id: '15-4', title: 'Day 15 - Video 4', link: 'https://example.com/day15/video4' },
      { id: '15-5', title: 'Day 15 - Video 5', link: 'https://example.com/day15/video5' },
      { id: '15-6', title: 'Day 15 - Video 6', link: 'https://example.com/day15/video6' },
      { id: '15-7', title: 'Day 15 - Video 7', link: 'https://example.com/day15/video7' },
      { id: '15-8', title: 'Day 15 - Video 8', link: 'https://example.com/day15/video8' },
      { id: '15-9', title: 'Day 15 - Video 9', link: 'https://example.com/day15/video9' },
      { id: '15-10', title: 'Day 15 - Video 10', link: 'https://example.com/day15/video10' },
      { id: '15-11', title: 'Day 15 - Video 11', link: 'https://example.com/day15/video11' },
      { id: '15-12', title: 'Day 15 - Video 12', link: 'https://example.com/day15/video12' },
      { id: '15-13', title: 'Day 15 - Video 13', link: 'https://example.com/day15/video13' },
      { id: '15-14', title: 'Day 15 - Video 14', link: 'https://example.com/day15/video14' },
      { id: '15-15', title: 'Day 15 - Video 15', link: 'https://example.com/day15/video15' },
      { id: '15-16', title: 'Day 15 - Video 16', link: 'https://example.com/day15/video16' },
      { id: '15-17', title: 'Day 15 - Video 17', link: 'https://example.com/day15/video17' },
      { id: '15-18', title: 'Day 15 - Video 18', link: 'https://example.com/day15/video18' },
      { id: '15-19', title: 'Day 15 - Video 19', link: 'https://example.com/day15/video19' },
      { id: '15-20', title: 'Day 15 - Video 20', link: 'https://example.com/day15/video20' }

    ],
    resources: [
      { id: '15-pdf-1', type: 'PDF', title: 'Day 15 - PDF 1', link: 'https://example.com/day15/resource1' },
      { id: '15-pdf-2', type: 'PDF', title: 'Day 15 - PDF 2', link: 'https://example.com/day15/resource2' },
      { id: '15-pdf-3', type: 'PDF', title: 'Day 15 - PDF 3', link: 'https://example.com/day15/resource3' }

    ],
  },
  {
    id: 16,
    dayNumber: 16,
    title: 'Day 16 Learning Module',
    videos: [
      { id: '16-1', title: 'Day 16 - Video 1', link: 'https://example.com/day16/video1' },
      { id: '16-2', title: 'Day 16 - Video 2', link: 'https://example.com/day16/video2' },
      { id: '16-3', title: 'Day 16 - Video 3', link: 'https://example.com/day16/video3' },
      { id: '16-4', title: 'Day 16 - Video 4', link: 'https://example.com/day16/video4' },
      { id: '16-5', title: 'Day 16 - Video 5', link: 'https://example.com/day16/video5' },
      { id: '16-6', title: 'Day 16 - Video 6', link: 'https://example.com/day16/video6' },
      { id: '16-7', title: 'Day 16 - Video 7', link: 'https://example.com/day16/video7' },
      { id: '16-8', title: 'Day 16 - Video 8', link: 'https://example.com/day16/video8' },
      { id: '16-9', title: 'Day 16 - Video 9', link: 'https://example.com/day16/video9' },
      { id: '16-10', title: 'Day 16 - Video 10', link: 'https://example.com/day16/video10' },
      { id: '16-11', title: 'Day 16 - Video 11', link: 'https://example.com/day16/video11' },
      { id: '16-12', title: 'Day 16 - Video 12', link: 'https://example.com/day16/video12' },
      { id: '16-13', title: 'Day 16 - Video 13', link: 'https://example.com/day16/video13' },
      { id: '16-14', title: 'Day 16 - Video 14', link: 'https://example.com/day16/video14' },
      { id: '16-15', title: 'Day 16 - Video 15', link: 'https://example.com/day16/video15' },
      { id: '16-16', title: 'Day 16 - Video 16', link: 'https://example.com/day16/video16' },
      { id: '16-17', title: 'Day 16 - Video 17', link: 'https://example.com/day16/video17' },
      { id: '16-18', title: 'Day 16 - Video 18', link: 'https://example.com/day16/video18' },
      { id: '16-19', title: 'Day 16 - Video 19', link: 'https://example.com/day16/video19' },
      { id: '16-20', title: 'Day 16 - Video 20', link: 'https://example.com/day16/video20' }

    ],
    resources: [
      { id: '16-pdf-1', type: 'PDF', title: 'Day 16 - PDF 1', link: 'https://example.com/day16/resource1' },
      { id: '16-pdf-2', type: 'PDF', title: 'Day 16 - PDF 2', link: 'https://example.com/day16/resource2' },
      { id: '16-pdf-3', type: 'PDF', title: 'Day 16 - PDF 3', link: 'https://example.com/day16/resource3' }

    ],
  },
  {
    id: 17,
    dayNumber: 17,
    title: 'Day 17 Learning Module',
    videos: [
      { id: '17-1', title: 'Day 17 - Video 1', link: 'https://example.com/day17/video1' },
      { id: '17-2', title: 'Day 17 - Video 2', link: 'https://example.com/day17/video2' },
      { id: '17-3', title: 'Day 17 - Video 3', link: 'https://example.com/day17/video3' },
      { id: '17-4', title: 'Day 17 - Video 4', link: 'https://example.com/day17/video4' },
      { id: '17-5', title: 'Day 17 - Video 5', link: 'https://example.com/day17/video5' },
      { id: '17-6', title: 'Day 17 - Video 6', link: 'https://example.com/day17/video6' },
      { id: '17-7', title: 'Day 17 - Video 7', link: 'https://example.com/day17/video7' },
      { id: '17-8', title: 'Day 17 - Video 8', link: 'https://example.com/day17/video8' },
      { id: '17-9', title: 'Day 17 - Video 9', link: 'https://example.com/day17/video9' },
      { id: '17-10', title: 'Day 17 - Video 10', link: 'https://example.com/day17/video10' },
      { id: '17-11', title: 'Day 17 - Video 11', link: 'https://example.com/day17/video11' },
      { id: '17-12', title: 'Day 17 - Video 12', link: 'https://example.com/day17/video12' },
      { id: '17-13', title: 'Day 17 - Video 13', link: 'https://example.com/day17/video13' },
      { id: '17-14', title: 'Day 17 - Video 14', link: 'https://example.com/day17/video14' },
      { id: '17-15', title: 'Day 17 - Video 15', link: 'https://example.com/day17/video15' },
      { id: '17-16', title: 'Day 17 - Video 16', link: 'https://example.com/day17/video16' },
      { id: '17-17', title: 'Day 17 - Video 17', link: 'https://example.com/day17/video17' },
      { id: '17-18', title: 'Day 17 - Video 18', link: 'https://example.com/day17/video18' },
      { id: '17-19', title: 'Day 17 - Video 19', link: 'https://example.com/day17/video19' },
      { id: '17-20', title: 'Day 17 - Video 20', link: 'https://example.com/day17/video20' }

    ],
    resources: [
      { id: '17-pdf-1', type: 'PDF', title: 'Day 17 - PDF 1', link: 'https://example.com/day17/resource1' },
      { id: '17-pdf-2', type: 'PDF', title: 'Day 17 - PDF 2', link: 'https://example.com/day17/resource2' },
      { id: '17-pdf-3', type: 'PDF', title: 'Day 17 - PDF 3', link: 'https://example.com/day17/resource3' }

    ],
  },
  {
    id: 18,
    dayNumber: 18,
    title: 'Day 18 Learning Module',
    videos: [
      { id: '18-1', title: 'Day 18 - Video 1', link: 'https://example.com/day18/video1' },
      { id: '18-2', title: 'Day 18 - Video 2', link: 'https://example.com/day18/video2' },
      { id: '18-3', title: 'Day 18 - Video 3', link: 'https://example.com/day18/video3' },
      { id: '18-4', title: 'Day 18 - Video 4', link: 'https://example.com/day18/video4' },
      { id: '18-5', title: 'Day 18 - Video 5', link: 'https://example.com/day18/video5' },
      { id: '18-6', title: 'Day 18 - Video 6', link: 'https://example.com/day18/video6' },
      { id: '18-7', title: 'Day 18 - Video 7', link: 'https://example.com/day18/video7' },
      { id: '18-8', title: 'Day 18 - Video 8', link: 'https://example.com/day18/video8' },
      { id: '18-9', title: 'Day 18 - Video 9', link: 'https://example.com/day18/video9' },
      { id: '18-10', title: 'Day 18 - Video 10', link: 'https://example.com/day18/video10' },
      { id: '18-11', title: 'Day 18 - Video 11', link: 'https://example.com/day18/video11' },
      { id: '18-12', title: 'Day 18 - Video 12', link: 'https://example.com/day18/video12' },
      { id: '18-13', title: 'Day 18 - Video 13', link: 'https://example.com/day18/video13' },
      { id: '18-14', title: 'Day 18 - Video 14', link: 'https://example.com/day18/video14' },
      { id: '18-15', title: 'Day 18 - Video 15', link: 'https://example.com/day18/video15' },
      { id: '18-16', title: 'Day 18 - Video 16', link: 'https://example.com/day18/video16' },
      { id: '18-17', title: 'Day 18 - Video 17', link: 'https://example.com/day18/video17' },
      { id: '18-18', title: 'Day 18 - Video 18', link: 'https://example.com/day18/video18' },
      { id: '18-19', title: 'Day 18 - Video 19', link: 'https://example.com/day18/video19' },
      { id: '18-20', title: 'Day 18 - Video 20', link: 'https://example.com/day18/video20' }

    ],
    resources: [
      { id: '18-pdf-1', type: 'PDF', title: 'Day 18 - PDF 1', link: 'https://example.com/day18/resource1' },
      { id: '18-pdf-2', type: 'PDF', title: 'Day 18 - PDF 2', link: 'https://example.com/day18/resource2' },
      { id: '18-pdf-3', type: 'PDF', title: 'Day 18 - PDF 3', link: 'https://example.com/day18/resource3' }

    ],
  },
  {
    id: 19,
    dayNumber: 19,
    title: 'Day 19 Learning Module',
    videos: [
      { id: '19-1', title: 'Day 19 - Video 1', link: 'https://example.com/day19/video1' },
      { id: '19-2', title: 'Day 19 - Video 2', link: 'https://example.com/day19/video2' },
      { id: '19-3', title: 'Day 19 - Video 3', link: 'https://example.com/day19/video3' },
      { id: '19-4', title: 'Day 19 - Video 4', link: 'https://example.com/day19/video4' },
      { id: '19-5', title: 'Day 19 - Video 5', link: 'https://example.com/day19/video5' },
      { id: '19-6', title: 'Day 19 - Video 6', link: 'https://example.com/day19/video6' },
      { id: '19-7', title: 'Day 19 - Video 7', link: 'https://example.com/day19/video7' },
      { id: '19-8', title: 'Day 19 - Video 8', link: 'https://example.com/day19/video8' },
      { id: '19-9', title: 'Day 19 - Video 9', link: 'https://example.com/day19/video9' },
      { id: '19-10', title: 'Day 19 - Video 10', link: 'https://example.com/day19/video10' },
      { id: '19-11', title: 'Day 19 - Video 11', link: 'https://example.com/day19/video11' },
      { id: '19-12', title: 'Day 19 - Video 12', link: 'https://example.com/day19/video12' },
      { id: '19-13', title: 'Day 19 - Video 13', link: 'https://example.com/day19/video13' },
      { id: '19-14', title: 'Day 19 - Video 14', link: 'https://example.com/day19/video14' },
      { id: '19-15', title: 'Day 19 - Video 15', link: 'https://example.com/day19/video15' },
      { id: '19-16', title: 'Day 19 - Video 16', link: 'https://example.com/day19/video16' },
      { id: '19-17', title: 'Day 19 - Video 17', link: 'https://example.com/day19/video17' },
      { id: '19-18', title: 'Day 19 - Video 18', link: 'https://example.com/day19/video18' },
      { id: '19-19', title: 'Day 19 - Video 19', link: 'https://example.com/day19/video19' },
      { id: '19-20', title: 'Day 19 - Video 20', link: 'https://example.com/day19/video20' }

    ],
    resources: [
      { id: '19-pdf-1', type: 'PDF', title: 'Day 19 - PDF 1', link: 'https://example.com/day19/resource1' },
      { id: '19-pdf-2', type: 'PDF', title: 'Day 19 - PDF 2', link: 'https://example.com/day19/resource2' },
      { id: '19-pdf-3', type: 'PDF', title: 'Day 19 - PDF 3', link: 'https://example.com/day19/resource3' }

    ],
  },
  {
    id: 20,
    dayNumber: 20,
    title: 'Day 20 Learning Module',
    videos: [
      { id: '20-1', title: 'Day 20 - Video 1', link: 'https://example.com/day20/video1' },
      { id: '20-2', title: 'Day 20 - Video 2', link: 'https://example.com/day20/video2' },
      { id: '20-3', title: 'Day 20 - Video 3', link: 'https://example.com/day20/video3' },
      { id: '20-4', title: 'Day 20 - Video 4', link: 'https://example.com/day20/video4' },
      { id: '20-5', title: 'Day 20 - Video 5', link: 'https://example.com/day20/video5' },
      { id: '20-6', title: 'Day 20 - Video 6', link: 'https://example.com/day20/video6' },
      { id: '20-7', title: 'Day 20 - Video 7', link: 'https://example.com/day20/video7' },
      { id: '20-8', title: 'Day 20 - Video 8', link: 'https://example.com/day20/video8' },
      { id: '20-9', title: 'Day 20 - Video 9', link: 'https://example.com/day20/video9' },
      { id: '20-10', title: 'Day 20 - Video 10', link: 'https://example.com/day20/video10' },
      { id: '20-11', title: 'Day 20 - Video 11', link: 'https://example.com/day20/video11' },
      { id: '20-12', title: 'Day 20 - Video 12', link: 'https://example.com/day20/video12' },
      { id: '20-13', title: 'Day 20 - Video 13', link: 'https://example.com/day20/video13' },
      { id: '20-14', title: 'Day 20 - Video 14', link: 'https://example.com/day20/video14' },
      { id: '20-15', title: 'Day 20 - Video 15', link: 'https://example.com/day20/video15' },
      { id: '20-16', title: 'Day 20 - Video 16', link: 'https://example.com/day20/video16' },
      { id: '20-17', title: 'Day 20 - Video 17', link: 'https://example.com/day20/video17' },
      { id: '20-18', title: 'Day 20 - Video 18', link: 'https://example.com/day20/video18' },
      { id: '20-19', title: 'Day 20 - Video 19', link: 'https://example.com/day20/video19' },
      { id: '20-20', title: 'Day 20 - Video 20', link: 'https://example.com/day20/video20' }

    ],
    resources: [
      { id: '20-pdf-1', type: 'PDF', title: 'Day 20 - PDF 1', link: 'https://example.com/day20/resource1' },
      { id: '20-pdf-2', type: 'PDF', title: 'Day 20 - PDF 2', link: 'https://example.com/day20/resource2' },
      { id: '20-pdf-3', type: 'PDF', title: 'Day 20 - PDF 3', link: 'https://example.com/day20/resource3' }

    ],
  },
  {
    id: 21,
    dayNumber: 21,
    title: 'Day 21 Learning Module',
    videos: [
      { id: '21-1', title: 'Day 21 - Video 1', link: 'https://example.com/day21/video1' },
      { id: '21-2', title: 'Day 21 - Video 2', link: 'https://example.com/day21/video2' },
      { id: '21-3', title: 'Day 21 - Video 3', link: 'https://example.com/day21/video3' },
      { id: '21-4', title: 'Day 21 - Video 4', link: 'https://example.com/day21/video4' },
      { id: '21-5', title: 'Day 21 - Video 5', link: 'https://example.com/day21/video5' },
      { id: '21-6', title: 'Day 21 - Video 6', link: 'https://example.com/day21/video6' },
      { id: '21-7', title: 'Day 21 - Video 7', link: 'https://example.com/day21/video7' },
      { id: '21-8', title: 'Day 21 - Video 8', link: 'https://example.com/day21/video8' },
      { id: '21-9', title: 'Day 21 - Video 9', link: 'https://example.com/day21/video9' },
      { id: '21-10', title: 'Day 21 - Video 10', link: 'https://example.com/day21/video10' },
      { id: '21-11', title: 'Day 21 - Video 11', link: 'https://example.com/day21/video11' },
      { id: '21-12', title: 'Day 21 - Video 12', link: 'https://example.com/day21/video12' },
      { id: '21-13', title: 'Day 21 - Video 13', link: 'https://example.com/day21/video13' },
      { id: '21-14', title: 'Day 21 - Video 14', link: 'https://example.com/day21/video14' },
      { id: '21-15', title: 'Day 21 - Video 15', link: 'https://example.com/day21/video15' },
      { id: '21-16', title: 'Day 21 - Video 16', link: 'https://example.com/day21/video16' },
      { id: '21-17', title: 'Day 21 - Video 17', link: 'https://example.com/day21/video17' },
      { id: '21-18', title: 'Day 21 - Video 18', link: 'https://example.com/day21/video18' },
      { id: '21-19', title: 'Day 21 - Video 19', link: 'https://example.com/day21/video19' },
      { id: '21-20', title: 'Day 21 - Video 20', link: 'https://example.com/day21/video20' }

    ],
    resources: [
      { id: '21-pdf-1', type: 'PDF', title: 'Day 21 - PDF 1', link: 'https://example.com/day21/resource1' },
      { id: '21-pdf-2', type: 'PDF', title: 'Day 21 - PDF 2', link: 'https://example.com/day21/resource2' },
      { id: '21-pdf-3', type: 'PDF', title: 'Day 21 - PDF 3', link: 'https://example.com/day21/resource3' }

    ],
  },
  {
    id: 22,
    dayNumber: 22,
    title: 'Day 22 Learning Module',
    videos: [
      { id: '22-1', title: 'Day 22 - Video 1', link: 'https://example.com/day22/video1' },
      { id: '22-2', title: 'Day 22 - Video 2', link: 'https://example.com/day22/video2' },
      { id: '22-3', title: 'Day 22 - Video 3', link: 'https://example.com/day22/video3' },
      { id: '22-4', title: 'Day 22 - Video 4', link: 'https://example.com/day22/video4' },
      { id: '22-5', title: 'Day 22 - Video 5', link: 'https://example.com/day22/video5' },
      { id: '22-6', title: 'Day 22 - Video 6', link: 'https://example.com/day22/video6' },
      { id: '22-7', title: 'Day 22 - Video 7', link: 'https://example.com/day22/video7' },
      { id: '22-8', title: 'Day 22 - Video 8', link: 'https://example.com/day22/video8' },
      { id: '22-9', title: 'Day 22 - Video 9', link: 'https://example.com/day22/video9' },
      { id: '22-10', title: 'Day 22 - Video 10', link: 'https://example.com/day22/video10' },
      { id: '22-11', title: 'Day 22 - Video 11', link: 'https://example.com/day22/video11' },
      { id: '22-12', title: 'Day 22 - Video 12', link: 'https://example.com/day22/video12' },
      { id: '22-13', title: 'Day 22 - Video 13', link: 'https://example.com/day22/video13' },
      { id: '22-14', title: 'Day 22 - Video 14', link: 'https://example.com/day22/video14' },
      { id: '22-15', title: 'Day 22 - Video 15', link: 'https://example.com/day22/video15' },
      { id: '22-16', title: 'Day 22 - Video 16', link: 'https://example.com/day22/video16' },
      { id: '22-17', title: 'Day 22 - Video 17', link: 'https://example.com/day22/video17' },
      { id: '22-18', title: 'Day 22 - Video 18', link: 'https://example.com/day22/video18' },
      { id: '22-19', title: 'Day 22 - Video 19', link: 'https://example.com/day22/video19' },
      { id: '22-20', title: 'Day 22 - Video 20', link: 'https://example.com/day22/video20' }

    ],
    resources: [
      { id: '22-pdf-1', type: 'PDF', title: 'Day 22 - PDF 1', link: 'https://example.com/day22/resource1' },
      { id: '22-pdf-2', type: 'PDF', title: 'Day 22 - PDF 2', link: 'https://example.com/day22/resource2' },
      { id: '22-pdf-3', type: 'PDF', title: 'Day 22 - PDF 3', link: 'https://example.com/day22/resource3' }

    ],
  },
  {
    id: 23,
    dayNumber: 23,
    title: 'Day 23 Learning Module',
    videos: [
      { id: '23-1', title: 'Day 23 - Video 1', link: 'https://example.com/day23/video1' },
      { id: '23-2', title: 'Day 23 - Video 2', link: 'https://example.com/day23/video2' },
      { id: '23-3', title: 'Day 23 - Video 3', link: 'https://example.com/day23/video3' },
      { id: '23-4', title: 'Day 23 - Video 4', link: 'https://example.com/day23/video4' },
      { id: '23-5', title: 'Day 23 - Video 5', link: 'https://example.com/day23/video5' },
      { id: '23-6', title: 'Day 23 - Video 6', link: 'https://example.com/day23/video6' },
      { id: '23-7', title: 'Day 23 - Video 7', link: 'https://example.com/day23/video7' },
      { id: '23-8', title: 'Day 23 - Video 8', link: 'https://example.com/day23/video8' },
      { id: '23-9', title: 'Day 23 - Video 9', link: 'https://example.com/day23/video9' },
      { id: '23-10', title: 'Day 23 - Video 10', link: 'https://example.com/day23/video10' },
      { id: '23-11', title: 'Day 23 - Video 11', link: 'https://example.com/day23/video11' },
      { id: '23-12', title: 'Day 23 - Video 12', link: 'https://example.com/day23/video12' },
      { id: '23-13', title: 'Day 23 - Video 13', link: 'https://example.com/day23/video13' },
      { id: '23-14', title: 'Day 23 - Video 14', link: 'https://example.com/day23/video14' },
      { id: '23-15', title: 'Day 23 - Video 15', link: 'https://example.com/day23/video15' },
      { id: '23-16', title: 'Day 23 - Video 16', link: 'https://example.com/day23/video16' },
      { id: '23-17', title: 'Day 23 - Video 17', link: 'https://example.com/day23/video17' },
      { id: '23-18', title: 'Day 23 - Video 18', link: 'https://example.com/day23/video18' },
      { id: '23-19', title: 'Day 23 - Video 19', link: 'https://example.com/day23/video19' },
      { id: '23-20', title: 'Day 23 - Video 20', link: 'https://example.com/day23/video20' }

    ],
    resources: [
      { id: '23-pdf-1', type: 'PDF', title: 'Day 23 - PDF 1', link: 'https://example.com/day23/resource1' },
      { id: '23-pdf-2', type: 'PDF', title: 'Day 23 - PDF 2', link: 'https://example.com/day23/resource2' },
      { id: '23-pdf-3', type: 'PDF', title: 'Day 23 - PDF 3', link: 'https://example.com/day23/resource3' }

    ],
  },
  {
    id: 24,
    dayNumber: 24,
    title: 'Day 24 Learning Module',
    videos: [
      { id: '24-1', title: 'Day 24 - Video 1', link: 'https://example.com/day24/video1' },
      { id: '24-2', title: 'Day 24 - Video 2', link: 'https://example.com/day24/video2' },
      { id: '24-3', title: 'Day 24 - Video 3', link: 'https://example.com/day24/video3' },
      { id: '24-4', title: 'Day 24 - Video 4', link: 'https://example.com/day24/video4' },
      { id: '24-5', title: 'Day 24 - Video 5', link: 'https://example.com/day24/video5' },
      { id: '24-6', title: 'Day 24 - Video 6', link: 'https://example.com/day24/video6' },
      { id: '24-7', title: 'Day 24 - Video 7', link: 'https://example.com/day24/video7' },
      { id: '24-8', title: 'Day 24 - Video 8', link: 'https://example.com/day24/video8' },
      { id: '24-9', title: 'Day 24 - Video 9', link: 'https://example.com/day24/video9' },
      { id: '24-10', title: 'Day 24 - Video 10', link: 'https://example.com/day24/video10' },
      { id: '24-11', title: 'Day 24 - Video 11', link: 'https://example.com/day24/video11' },
      { id: '24-12', title: 'Day 24 - Video 12', link: 'https://example.com/day24/video12' },
      { id: '24-13', title: 'Day 24 - Video 13', link: 'https://example.com/day24/video13' },
      { id: '24-14', title: 'Day 24 - Video 14', link: 'https://example.com/day24/video14' },
      { id: '24-15', title: 'Day 24 - Video 15', link: 'https://example.com/day24/video15' },
      { id: '24-16', title: 'Day 24 - Video 16', link: 'https://example.com/day24/video16' },
      { id: '24-17', title: 'Day 24 - Video 17', link: 'https://example.com/day24/video17' },
      { id: '24-18', title: 'Day 24 - Video 18', link: 'https://example.com/day24/video18' },
      { id: '24-19', title: 'Day 24 - Video 19', link: 'https://example.com/day24/video19' },
      { id: '24-20', title: 'Day 24 - Video 20', link: 'https://example.com/day24/video20' }

    ],
    resources: [
      { id: '24-pdf-1', type: 'PDF', title: 'Day 24 - PDF 1', link: 'https://example.com/day24/resource1' },
      { id: '24-pdf-2', type: 'PDF', title: 'Day 24 - PDF 2', link: 'https://example.com/day24/resource2' },
      { id: '24-pdf-3', type: 'PDF', title: 'Day 24 - PDF 3', link: 'https://example.com/day24/resource3' }

    ],
  },
  {
    id: 25,
    dayNumber: 25,
    title: 'Day 25 Learning Module',
    videos: [
      { id: '25-1', title: 'Day 25 - Video 1', link: 'https://example.com/day25/video1' },
      { id: '25-2', title: 'Day 25 - Video 2', link: 'https://example.com/day25/video2' },
      { id: '25-3', title: 'Day 25 - Video 3', link: 'https://example.com/day25/video3' },
      { id: '25-4', title: 'Day 25 - Video 4', link: 'https://example.com/day25/video4' },
      { id: '25-5', title: 'Day 25 - Video 5', link: 'https://example.com/day25/video5' },
      { id: '25-6', title: 'Day 25 - Video 6', link: 'https://example.com/day25/video6' },
      { id: '25-7', title: 'Day 25 - Video 7', link: 'https://example.com/day25/video7' },
      { id: '25-8', title: 'Day 25 - Video 8', link: 'https://example.com/day25/video8' },
      { id: '25-9', title: 'Day 25 - Video 9', link: 'https://example.com/day25/video9' },
      { id: '25-10', title: 'Day 25 - Video 10', link: 'https://example.com/day25/video10' },
      { id: '25-11', title: 'Day 25 - Video 11', link: 'https://example.com/day25/video11' },
      { id: '25-12', title: 'Day 25 - Video 12', link: 'https://example.com/day25/video12' },
      { id: '25-13', title: 'Day 25 - Video 13', link: 'https://example.com/day25/video13' },
      { id: '25-14', title: 'Day 25 - Video 14', link: 'https://example.com/day25/video14' },
      { id: '25-15', title: 'Day 25 - Video 15', link: 'https://example.com/day25/video15' },
      { id: '25-16', title: 'Day 25 - Video 16', link: 'https://example.com/day25/video16' },
      { id: '25-17', title: 'Day 25 - Video 17', link: 'https://example.com/day25/video17' },
      { id: '25-18', title: 'Day 25 - Video 18', link: 'https://example.com/day25/video18' },
      { id: '25-19', title: 'Day 25 - Video 19', link: 'https://example.com/day25/video19' },
      { id: '25-20', title: 'Day 25 - Video 20', link: 'https://example.com/day25/video20' }

    ],
    resources: [
      { id: '25-pdf-1', type: 'PDF', title: 'Day 25 - PDF 1', link: 'https://example.com/day25/resource1' },
      { id: '25-pdf-2', type: 'PDF', title: 'Day 25 - PDF 2', link: 'https://example.com/day25/resource2' },
      { id: '25-pdf-3', type: 'PDF', title: 'Day 25 - PDF 3', link: 'https://example.com/day25/resource3' }

    ],
  },
  {
    id: 26,
    dayNumber: 26,
    title: 'Day 26 Learning Module',
    videos: [
      { id: '26-1', title: 'Day 26 - Video 1', link: 'https://example.com/day26/video1' },
      { id: '26-2', title: 'Day 26 - Video 2', link: 'https://example.com/day26/video2' },
      { id: '26-3', title: 'Day 26 - Video 3', link: 'https://example.com/day26/video3' },
      { id: '26-4', title: 'Day 26 - Video 4', link: 'https://example.com/day26/video4' },
      { id: '26-5', title: 'Day 26 - Video 5', link: 'https://example.com/day26/video5' },
      { id: '26-6', title: 'Day 26 - Video 6', link: 'https://example.com/day26/video6' },
      { id: '26-7', title: 'Day 26 - Video 7', link: 'https://example.com/day26/video7' },
      { id: '26-8', title: 'Day 26 - Video 8', link: 'https://example.com/day26/video8' },
      { id: '26-9', title: 'Day 26 - Video 9', link: 'https://example.com/day26/video9' },
      { id: '26-10', title: 'Day 26 - Video 10', link: 'https://example.com/day26/video10' },
      { id: '26-11', title: 'Day 26 - Video 11', link: 'https://example.com/day26/video11' },
      { id: '26-12', title: 'Day 26 - Video 12', link: 'https://example.com/day26/video12' },
      { id: '26-13', title: 'Day 26 - Video 13', link: 'https://example.com/day26/video13' },
      { id: '26-14', title: 'Day 26 - Video 14', link: 'https://example.com/day26/video14' },
      { id: '26-15', title: 'Day 26 - Video 15', link: 'https://example.com/day26/video15' },
      { id: '26-16', title: 'Day 26 - Video 16', link: 'https://example.com/day26/video16' },
      { id: '26-17', title: 'Day 26 - Video 17', link: 'https://example.com/day26/video17' },
      { id: '26-18', title: 'Day 26 - Video 18', link: 'https://example.com/day26/video18' },
      { id: '26-19', title: 'Day 26 - Video 19', link: 'https://example.com/day26/video19' },
      { id: '26-20', title: 'Day 26 - Video 20', link: 'https://example.com/day26/video20' }

    ],
    resources: [
      { id: '26-pdf-1', type: 'PDF', title: 'Day 26 - PDF 1', link: 'https://example.com/day26/resource1' },
      { id: '26-pdf-2', type: 'PDF', title: 'Day 26 - PDF 2', link: 'https://example.com/day26/resource2' },
      { id: '26-pdf-3', type: 'PDF', title: 'Day 26 - PDF 3', link: 'https://example.com/day26/resource3' }

    ],
  },
  {
    id: 27,
    dayNumber: 27,
    title: 'Day 27 Learning Module',
    videos: [
      { id: '27-1', title: 'Day 27 - Video 1', link: 'https://example.com/day27/video1' },
      { id: '27-2', title: 'Day 27 - Video 2', link: 'https://example.com/day27/video2' },
      { id: '27-3', title: 'Day 27 - Video 3', link: 'https://example.com/day27/video3' },
      { id: '27-4', title: 'Day 27 - Video 4', link: 'https://example.com/day27/video4' },
      { id: '27-5', title: 'Day 27 - Video 5', link: 'https://example.com/day27/video5' },
      { id: '27-6', title: 'Day 27 - Video 6', link: 'https://example.com/day27/video6' },
      { id: '27-7', title: 'Day 27 - Video 7', link: 'https://example.com/day27/video7' },
      { id: '27-8', title: 'Day 27 - Video 8', link: 'https://example.com/day27/video8' },
      { id: '27-9', title: 'Day 27 - Video 9', link: 'https://example.com/day27/video9' },
      { id: '27-10', title: 'Day 27 - Video 10', link: 'https://example.com/day27/video10' },
      { id: '27-11', title: 'Day 27 - Video 11', link: 'https://example.com/day27/video11' },
      { id: '27-12', title: 'Day 27 - Video 12', link: 'https://example.com/day27/video12' },
      { id: '27-13', title: 'Day 27 - Video 13', link: 'https://example.com/day27/video13' },
      { id: '27-14', title: 'Day 27 - Video 14', link: 'https://example.com/day27/video14' },
      { id: '27-15', title: 'Day 27 - Video 15', link: 'https://example.com/day27/video15' },
      { id: '27-16', title: 'Day 27 - Video 16', link: 'https://example.com/day27/video16' },
      { id: '27-17', title: 'Day 27 - Video 17', link: 'https://example.com/day27/video17' },
      { id: '27-18', title: 'Day 27 - Video 18', link: 'https://example.com/day27/video18' },
      { id: '27-19', title: 'Day 27 - Video 19', link: 'https://example.com/day27/video19' },
      { id: '27-20', title: 'Day 27 - Video 20', link: 'https://example.com/day27/video20' }

    ],
    resources: [
      { id: '27-pdf-1', type: 'PDF', title: 'Day 27 - PDF 1', link: 'https://example.com/day27/resource1' },
      { id: '27-pdf-2', type: 'PDF', title: 'Day 27 - PDF 2', link: 'https://example.com/day27/resource2' },
      { id: '27-pdf-3', type: 'PDF', title: 'Day 27 - PDF 3', link: 'https://example.com/day27/resource3' }

    ],
  },
  {
    id: 28,
    dayNumber: 28,
    title: 'Day 28 Learning Module',
    videos: [
      { id: '28-1', title: 'Day 28 - Video 1', link: 'https://example.com/day28/video1' },
      { id: '28-2', title: 'Day 28 - Video 2', link: 'https://example.com/day28/video2' },
      { id: '28-3', title: 'Day 28 - Video 3', link: 'https://example.com/day28/video3' },
      { id: '28-4', title: 'Day 28 - Video 4', link: 'https://example.com/day28/video4' },
      { id: '28-5', title: 'Day 28 - Video 5', link: 'https://example.com/day28/video5' },
      { id: '28-6', title: 'Day 28 - Video 6', link: 'https://example.com/day28/video6' },
      { id: '28-7', title: 'Day 28 - Video 7', link: 'https://example.com/day28/video7' },
      { id: '28-8', title: 'Day 28 - Video 8', link: 'https://example.com/day28/video8' },
      { id: '28-9', title: 'Day 28 - Video 9', link: 'https://example.com/day28/video9' },
      { id: '28-10', title: 'Day 28 - Video 10', link: 'https://example.com/day28/video10' },
      { id: '28-11', title: 'Day 28 - Video 11', link: 'https://example.com/day28/video11' },
      { id: '28-12', title: 'Day 28 - Video 12', link: 'https://example.com/day28/video12' },
      { id: '28-13', title: 'Day 28 - Video 13', link: 'https://example.com/day28/video13' },
      { id: '28-14', title: 'Day 28 - Video 14', link: 'https://example.com/day28/video14' },
      { id: '28-15', title: 'Day 28 - Video 15', link: 'https://example.com/day28/video15' },
      { id: '28-16', title: 'Day 28 - Video 16', link: 'https://example.com/day28/video16' },
      { id: '28-17', title: 'Day 28 - Video 17', link: 'https://example.com/day28/video17' },
      { id: '28-18', title: 'Day 28 - Video 18', link: 'https://example.com/day28/video18' },
      { id: '28-19', title: 'Day 28 - Video 19', link: 'https://example.com/day28/video19' },
      { id: '28-20', title: 'Day 28 - Video 20', link: 'https://example.com/day28/video20' }

    ],
    resources: [
      { id: '28-pdf-1', type: 'PDF', title: 'Day 28 - PDF 1', link: 'https://example.com/day28/resource1' },
      { id: '28-pdf-2', type: 'PDF', title: 'Day 28 - PDF 2', link: 'https://example.com/day28/resource2' },
      { id: '28-pdf-3', type: 'PDF', title: 'Day 28 - PDF 3', link: 'https://example.com/day28/resource3' }

    ],
  },
  {
    id: 29,
    dayNumber: 29,
    title: 'Day 29 Learning Module',
    videos: [
      { id: '29-1', title: 'Day 29 - Video 1', link: 'https://example.com/day29/video1' },
      { id: '29-2', title: 'Day 29 - Video 2', link: 'https://example.com/day29/video2' },
      { id: '29-3', title: 'Day 29 - Video 3', link: 'https://example.com/day29/video3' },
      { id: '29-4', title: 'Day 29 - Video 4', link: 'https://example.com/day29/video4' },
      { id: '29-5', title: 'Day 29 - Video 5', link: 'https://example.com/day29/video5' },
      { id: '29-6', title: 'Day 29 - Video 6', link: 'https://example.com/day29/video6' },
      { id: '29-7', title: 'Day 29 - Video 7', link: 'https://example.com/day29/video7' },
      { id: '29-8', title: 'Day 29 - Video 8', link: 'https://example.com/day29/video8' },
      { id: '29-9', title: 'Day 29 - Video 9', link: 'https://example.com/day29/video9' },
      { id: '29-10', title: 'Day 29 - Video 10', link: 'https://example.com/day29/video10' },
      { id: '29-11', title: 'Day 29 - Video 11', link: 'https://example.com/day29/video11' },
      { id: '29-12', title: 'Day 29 - Video 12', link: 'https://example.com/day29/video12' },
      { id: '29-13', title: 'Day 29 - Video 13', link: 'https://example.com/day29/video13' },
      { id: '29-14', title: 'Day 29 - Video 14', link: 'https://example.com/day29/video14' },
      { id: '29-15', title: 'Day 29 - Video 15', link: 'https://example.com/day29/video15' },
      { id: '29-16', title: 'Day 29 - Video 16', link: 'https://example.com/day29/video16' },
      { id: '29-17', title: 'Day 29 - Video 17', link: 'https://example.com/day29/video17' },
      { id: '29-18', title: 'Day 29 - Video 18', link: 'https://example.com/day29/video18' },
      { id: '29-19', title: 'Day 29 - Video 19', link: 'https://example.com/day29/video19' },
      { id: '29-20', title: 'Day 29 - Video 20', link: 'https://example.com/day29/video20' }

    ],
    resources: [
      { id: '29-pdf-1', type: 'PDF', title: 'Day 29 - PDF 1', link: 'https://example.com/day29/resource1' },
      { id: '29-pdf-2', type: 'PDF', title: 'Day 29 - PDF 2', link: 'https://example.com/day29/resource2' },
      { id: '29-pdf-3', type: 'PDF', title: 'Day 29 - PDF 3', link: 'https://example.com/day29/resource3' }

    ],
  },
  {
    id: 30,
    dayNumber: 30,
    title: 'Day 30 Learning Module',
    videos: [
      { id: '30-1', title: 'Day 30 - Video 1', link: 'https://example.com/day30/video1' },
      { id: '30-2', title: 'Day 30 - Video 2', link: 'https://example.com/day30/video2' },
      { id: '30-3', title: 'Day 30 - Video 3', link: 'https://example.com/day30/video3' },
      { id: '30-4', title: 'Day 30 - Video 4', link: 'https://example.com/day30/video4' },
      { id: '30-5', title: 'Day 30 - Video 5', link: 'https://example.com/day30/video5' },
      { id: '30-6', title: 'Day 30 - Video 6', link: 'https://example.com/day30/video6' },
      { id: '30-7', title: 'Day 30 - Video 7', link: 'https://example.com/day30/video7' },
      { id: '30-8', title: 'Day 30 - Video 8', link: 'https://example.com/day30/video8' },
      { id: '30-9', title: 'Day 30 - Video 9', link: 'https://example.com/day30/video9' },
      { id: '30-10', title: 'Day 30 - Video 10', link: 'https://example.com/day30/video10' },
      { id: '30-11', title: 'Day 30 - Video 11', link: 'https://example.com/day30/video11' },
      { id: '30-12', title: 'Day 30 - Video 12', link: 'https://example.com/day30/video12' },
      { id: '30-13', title: 'Day 30 - Video 13', link: 'https://example.com/day30/video13' },
      { id: '30-14', title: 'Day 30 - Video 14', link: 'https://example.com/day30/video14' },
      { id: '30-15', title: 'Day 30 - Video 15', link: 'https://example.com/day30/video15' },
      { id: '30-16', title: 'Day 30 - Video 16', link: 'https://example.com/day30/video16' },
      { id: '30-17', title: 'Day 30 - Video 17', link: 'https://example.com/day30/video17' },
      { id: '30-18', title: 'Day 30 - Video 18', link: 'https://example.com/day30/video18' },
      { id: '30-19', title: 'Day 30 - Video 19', link: 'https://example.com/day30/video19' },
      { id: '30-20', title: 'Day 30 - Video 20', link: 'https://example.com/day30/video20' }

    ],
    resources: [
      { id: '30-pdf-1', type: 'PDF', title: 'Day 30 - PDF 1', link: 'https://example.com/day30/resource1' },
      { id: '30-pdf-2', type: 'PDF', title: 'Day 30 - PDF 2', link: 'https://example.com/day30/resource2' },
      { id: '30-pdf-3', type: 'PDF', title: 'Day 30 - PDF 3', link: 'https://example.com/day30/resource3' }

    ],
  },
  {
    id: 31,
    dayNumber: 31,
    title: 'Day 31 Learning Module',
    videos: [
      { id: '31-1', title: 'Day 31 - Video 1', link: 'https://example.com/day31/video1' },
      { id: '31-2', title: 'Day 31 - Video 2', link: 'https://example.com/day31/video2' },
      { id: '31-3', title: 'Day 31 - Video 3', link: 'https://example.com/day31/video3' },
      { id: '31-4', title: 'Day 31 - Video 4', link: 'https://example.com/day31/video4' },
      { id: '31-5', title: 'Day 31 - Video 5', link: 'https://example.com/day31/video5' },
      { id: '31-6', title: 'Day 31 - Video 6', link: 'https://example.com/day31/video6' },
      { id: '31-7', title: 'Day 31 - Video 7', link: 'https://example.com/day31/video7' },
      { id: '31-8', title: 'Day 31 - Video 8', link: 'https://example.com/day31/video8' },
      { id: '31-9', title: 'Day 31 - Video 9', link: 'https://example.com/day31/video9' },
      { id: '31-10', title: 'Day 31 - Video 10', link: 'https://example.com/day31/video10' },
      { id: '31-11', title: 'Day 31 - Video 11', link: 'https://example.com/day31/video11' },
      { id: '31-12', title: 'Day 31 - Video 12', link: 'https://example.com/day31/video12' },
      { id: '31-13', title: 'Day 31 - Video 13', link: 'https://example.com/day31/video13' },
      { id: '31-14', title: 'Day 31 - Video 14', link: 'https://example.com/day31/video14' },
      { id: '31-15', title: 'Day 31 - Video 15', link: 'https://example.com/day31/video15' },
      { id: '31-16', title: 'Day 31 - Video 16', link: 'https://example.com/day31/video16' },
      { id: '31-17', title: 'Day 31 - Video 17', link: 'https://example.com/day31/video17' },
      { id: '31-18', title: 'Day 31 - Video 18', link: 'https://example.com/day31/video18' },
      { id: '31-19', title: 'Day 31 - Video 19', link: 'https://example.com/day31/video19' },
      { id: '31-20', title: 'Day 31 - Video 20', link: 'https://example.com/day31/video20' }

    ],
    resources: [
      { id: '31-pdf-1', type: 'PDF', title: 'Day 31 - PDF 1', link: 'https://example.com/day31/resource1' },
      { id: '31-pdf-2', type: 'PDF', title: 'Day 31 - PDF 2', link: 'https://example.com/day31/resource2' },
      { id: '31-pdf-3', type: 'PDF', title: 'Day 31 - PDF 3', link: 'https://example.com/day31/resource3' }

    ],
  },
  {
    id: 32,
    dayNumber: 32,
    title: 'Day 32 Learning Module',
    videos: [
      { id: '32-1', title: 'Day 32 - Video 1', link: 'https://example.com/day32/video1' },
      { id: '32-2', title: 'Day 32 - Video 2', link: 'https://example.com/day32/video2' },
      { id: '32-3', title: 'Day 32 - Video 3', link: 'https://example.com/day32/video3' },
      { id: '32-4', title: 'Day 32 - Video 4', link: 'https://example.com/day32/video4' },
      { id: '32-5', title: 'Day 32 - Video 5', link: 'https://example.com/day32/video5' },
      { id: '32-6', title: 'Day 32 - Video 6', link: 'https://example.com/day32/video6' },
      { id: '32-7', title: 'Day 32 - Video 7', link: 'https://example.com/day32/video7' },
      { id: '32-8', title: 'Day 32 - Video 8', link: 'https://example.com/day32/video8' },
      { id: '32-9', title: 'Day 32 - Video 9', link: 'https://example.com/day32/video9' },
      { id: '32-10', title: 'Day 32 - Video 10', link: 'https://example.com/day32/video10' },
      { id: '32-11', title: 'Day 32 - Video 11', link: 'https://example.com/day32/video11' },
      { id: '32-12', title: 'Day 32 - Video 12', link: 'https://example.com/day32/video12' },
      { id: '32-13', title: 'Day 32 - Video 13', link: 'https://example.com/day32/video13' },
      { id: '32-14', title: 'Day 32 - Video 14', link: 'https://example.com/day32/video14' },
      { id: '32-15', title: 'Day 32 - Video 15', link: 'https://example.com/day32/video15' },
      { id: '32-16', title: 'Day 32 - Video 16', link: 'https://example.com/day32/video16' },
      { id: '32-17', title: 'Day 32 - Video 17', link: 'https://example.com/day32/video17' },
      { id: '32-18', title: 'Day 32 - Video 18', link: 'https://example.com/day32/video18' },
      { id: '32-19', title: 'Day 32 - Video 19', link: 'https://example.com/day32/video19' },
      { id: '32-20', title: 'Day 32 - Video 20', link: 'https://example.com/day32/video20' }

    ],
    resources: [
      { id: '32-pdf-1', type: 'PDF', title: 'Day 32 - PDF 1', link: 'https://example.com/day32/resource1' },
      { id: '32-pdf-2', type: 'PDF', title: 'Day 32 - PDF 2', link: 'https://example.com/day32/resource2' },
      { id: '32-pdf-3', type: 'PDF', title: 'Day 32 - PDF 3', link: 'https://example.com/day32/resource3' }

    ],
  },
  {
    id: 33,
    dayNumber: 33,
    title: 'Day 33 Learning Module',
    videos: [
      { id: '33-1', title: 'Day 33 - Video 1', link: 'https://example.com/day33/video1' },
      { id: '33-2', title: 'Day 33 - Video 2', link: 'https://example.com/day33/video2' },
      { id: '33-3', title: 'Day 33 - Video 3', link: 'https://example.com/day33/video3' },
      { id: '33-4', title: 'Day 33 - Video 4', link: 'https://example.com/day33/video4' },
      { id: '33-5', title: 'Day 33 - Video 5', link: 'https://example.com/day33/video5' },
      { id: '33-6', title: 'Day 33 - Video 6', link: 'https://example.com/day33/video6' },
      { id: '33-7', title: 'Day 33 - Video 7', link: 'https://example.com/day33/video7' },
      { id: '33-8', title: 'Day 33 - Video 8', link: 'https://example.com/day33/video8' },
      { id: '33-9', title: 'Day 33 - Video 9', link: 'https://example.com/day33/video9' },
      { id: '33-10', title: 'Day 33 - Video 10', link: 'https://example.com/day33/video10' },
      { id: '33-11', title: 'Day 33 - Video 11', link: 'https://example.com/day33/video11' },
      { id: '33-12', title: 'Day 33 - Video 12', link: 'https://example.com/day33/video12' },
      { id: '33-13', title: 'Day 33 - Video 13', link: 'https://example.com/day33/video13' },
      { id: '33-14', title: 'Day 33 - Video 14', link: 'https://example.com/day33/video14' },
      { id: '33-15', title: 'Day 33 - Video 15', link: 'https://example.com/day33/video15' },
      { id: '33-16', title: 'Day 33 - Video 16', link: 'https://example.com/day33/video16' },
      { id: '33-17', title: 'Day 33 - Video 17', link: 'https://example.com/day33/video17' },
      { id: '33-18', title: 'Day 33 - Video 18', link: 'https://example.com/day33/video18' },
      { id: '33-19', title: 'Day 33 - Video 19', link: 'https://example.com/day33/video19' },
      { id: '33-20', title: 'Day 33 - Video 20', link: 'https://example.com/day33/video20' }

    ],
    resources: [
      { id: '33-pdf-1', type: 'PDF', title: 'Day 33 - PDF 1', link: 'https://example.com/day33/resource1' },
      { id: '33-pdf-2', type: 'PDF', title: 'Day 33 - PDF 2', link: 'https://example.com/day33/resource2' },
      { id: '33-pdf-3', type: 'PDF', title: 'Day 33 - PDF 3', link: 'https://example.com/day33/resource3' }

    ],
  },
  {
    id: 34,
    dayNumber: 34,
    title: 'Day 34 Learning Module',
    videos: [
      { id: '34-1', title: 'Day 34 - Video 1', link: 'https://example.com/day34/video1' },
      { id: '34-2', title: 'Day 34 - Video 2', link: 'https://example.com/day34/video2' },
      { id: '34-3', title: 'Day 34 - Video 3', link: 'https://example.com/day34/video3' },
      { id: '34-4', title: 'Day 34 - Video 4', link: 'https://example.com/day34/video4' },
      { id: '34-5', title: 'Day 34 - Video 5', link: 'https://example.com/day34/video5' },
      { id: '34-6', title: 'Day 34 - Video 6', link: 'https://example.com/day34/video6' },
      { id: '34-7', title: 'Day 34 - Video 7', link: 'https://example.com/day34/video7' },
      { id: '34-8', title: 'Day 34 - Video 8', link: 'https://example.com/day34/video8' },
      { id: '34-9', title: 'Day 34 - Video 9', link: 'https://example.com/day34/video9' },
      { id: '34-10', title: 'Day 34 - Video 10', link: 'https://example.com/day34/video10' },
      { id: '34-11', title: 'Day 34 - Video 11', link: 'https://example.com/day34/video11' },
      { id: '34-12', title: 'Day 34 - Video 12', link: 'https://example.com/day34/video12' },
      { id: '34-13', title: 'Day 34 - Video 13', link: 'https://example.com/day34/video13' },
      { id: '34-14', title: 'Day 34 - Video 14', link: 'https://example.com/day34/video14' },
      { id: '34-15', title: 'Day 34 - Video 15', link: 'https://example.com/day34/video15' },
      { id: '34-16', title: 'Day 34 - Video 16', link: 'https://example.com/day34/video16' },
      { id: '34-17', title: 'Day 34 - Video 17', link: 'https://example.com/day34/video17' },
      { id: '34-18', title: 'Day 34 - Video 18', link: 'https://example.com/day34/video18' },
      { id: '34-19', title: 'Day 34 - Video 19', link: 'https://example.com/day34/video19' },
      { id: '34-20', title: 'Day 34 - Video 20', link: 'https://example.com/day34/video20' }

    ],
    resources: [
      { id: '34-pdf-1', type: 'PDF', title: 'Day 34 - PDF 1', link: 'https://example.com/day34/resource1' },
      { id: '34-pdf-2', type: 'PDF', title: 'Day 34 - PDF 2', link: 'https://example.com/day34/resource2' },
      { id: '34-pdf-3', type: 'PDF', title: 'Day 34 - PDF 3', link: 'https://example.com/day34/resource3' }

    ],
  },
  {
    id: 35,
    dayNumber: 35,
    title: 'Day 35 Learning Module',
    videos: [
      { id: '35-1', title: 'Day 35 - Video 1', link: 'https://example.com/day35/video1' },
      { id: '35-2', title: 'Day 35 - Video 2', link: 'https://example.com/day35/video2' },
      { id: '35-3', title: 'Day 35 - Video 3', link: 'https://example.com/day35/video3' },
      { id: '35-4', title: 'Day 35 - Video 4', link: 'https://example.com/day35/video4' },
      { id: '35-5', title: 'Day 35 - Video 5', link: 'https://example.com/day35/video5' },
      { id: '35-6', title: 'Day 35 - Video 6', link: 'https://example.com/day35/video6' },
      { id: '35-7', title: 'Day 35 - Video 7', link: 'https://example.com/day35/video7' },
      { id: '35-8', title: 'Day 35 - Video 8', link: 'https://example.com/day35/video8' },
      { id: '35-9', title: 'Day 35 - Video 9', link: 'https://example.com/day35/video9' },
      { id: '35-10', title: 'Day 35 - Video 10', link: 'https://example.com/day35/video10' },
      { id: '35-11', title: 'Day 35 - Video 11', link: 'https://example.com/day35/video11' },
      { id: '35-12', title: 'Day 35 - Video 12', link: 'https://example.com/day35/video12' },
      { id: '35-13', title: 'Day 35 - Video 13', link: 'https://example.com/day35/video13' },
      { id: '35-14', title: 'Day 35 - Video 14', link: 'https://example.com/day35/video14' },
      { id: '35-15', title: 'Day 35 - Video 15', link: 'https://example.com/day35/video15' },
      { id: '35-16', title: 'Day 35 - Video 16', link: 'https://example.com/day35/video16' },
      { id: '35-17', title: 'Day 35 - Video 17', link: 'https://example.com/day35/video17' },
      { id: '35-18', title: 'Day 35 - Video 18', link: 'https://example.com/day35/video18' },
      { id: '35-19', title: 'Day 35 - Video 19', link: 'https://example.com/day35/video19' },
      { id: '35-20', title: 'Day 35 - Video 20', link: 'https://example.com/day35/video20' }

    ],
    resources: [
      { id: '35-pdf-1', type: 'PDF', title: 'Day 35 - PDF 1', link: 'https://example.com/day35/resource1' },
      { id: '35-pdf-2', type: 'PDF', title: 'Day 35 - PDF 2', link: 'https://example.com/day35/resource2' },
      { id: '35-pdf-3', type: 'PDF', title: 'Day 35 - PDF 3', link: 'https://example.com/day35/resource3' }

    ],
  },
  {
    id: 36,
    dayNumber: 36,
    title: 'Day 36 Learning Module',
    videos: [
      { id: '36-1', title: 'Day 36 - Video 1', link: 'https://example.com/day36/video1' },
      { id: '36-2', title: 'Day 36 - Video 2', link: 'https://example.com/day36/video2' },
      { id: '36-3', title: 'Day 36 - Video 3', link: 'https://example.com/day36/video3' },
      { id: '36-4', title: 'Day 36 - Video 4', link: 'https://example.com/day36/video4' },
      { id: '36-5', title: 'Day 36 - Video 5', link: 'https://example.com/day36/video5' },
      { id: '36-6', title: 'Day 36 - Video 6', link: 'https://example.com/day36/video6' },
      { id: '36-7', title: 'Day 36 - Video 7', link: 'https://example.com/day36/video7' },
      { id: '36-8', title: 'Day 36 - Video 8', link: 'https://example.com/day36/video8' },
      { id: '36-9', title: 'Day 36 - Video 9', link: 'https://example.com/day36/video9' },
      { id: '36-10', title: 'Day 36 - Video 10', link: 'https://example.com/day36/video10' },
      { id: '36-11', title: 'Day 36 - Video 11', link: 'https://example.com/day36/video11' },
      { id: '36-12', title: 'Day 36 - Video 12', link: 'https://example.com/day36/video12' },
      { id: '36-13', title: 'Day 36 - Video 13', link: 'https://example.com/day36/video13' },
      { id: '36-14', title: 'Day 36 - Video 14', link: 'https://example.com/day36/video14' },
      { id: '36-15', title: 'Day 36 - Video 15', link: 'https://example.com/day36/video15' },
      { id: '36-16', title: 'Day 36 - Video 16', link: 'https://example.com/day36/video16' },
      { id: '36-17', title: 'Day 36 - Video 17', link: 'https://example.com/day36/video17' },
      { id: '36-18', title: 'Day 36 - Video 18', link: 'https://example.com/day36/video18' },
      { id: '36-19', title: 'Day 36 - Video 19', link: 'https://example.com/day36/video19' },
      { id: '36-20', title: 'Day 36 - Video 20', link: 'https://example.com/day36/video20' }

    ],
    resources: [
      { id: '36-pdf-1', type: 'PDF', title: 'Day 36 - PDF 1', link: 'https://example.com/day36/resource1' },
      { id: '36-pdf-2', type: 'PDF', title: 'Day 36 - PDF 2', link: 'https://example.com/day36/resource2' },
      { id: '36-pdf-3', type: 'PDF', title: 'Day 36 - PDF 3', link: 'https://example.com/day36/resource3' }

    ],
  },
  {
    id: 37,
    dayNumber: 37,
    title: 'Day 37 Learning Module',
    videos: [
      { id: '37-1', title: 'Day 37 - Video 1', link: 'https://example.com/day37/video1' },
      { id: '37-2', title: 'Day 37 - Video 2', link: 'https://example.com/day37/video2' },
      { id: '37-3', title: 'Day 37 - Video 3', link: 'https://example.com/day37/video3' },
      { id: '37-4', title: 'Day 37 - Video 4', link: 'https://example.com/day37/video4' },
      { id: '37-5', title: 'Day 37 - Video 5', link: 'https://example.com/day37/video5' },
      { id: '37-6', title: 'Day 37 - Video 6', link: 'https://example.com/day37/video6' },
      { id: '37-7', title: 'Day 37 - Video 7', link: 'https://example.com/day37/video7' },
      { id: '37-8', title: 'Day 37 - Video 8', link: 'https://example.com/day37/video8' },
      { id: '37-9', title: 'Day 37 - Video 9', link: 'https://example.com/day37/video9' },
      { id: '37-10', title: 'Day 37 - Video 10', link: 'https://example.com/day37/video10' },
      { id: '37-11', title: 'Day 37 - Video 11', link: 'https://example.com/day37/video11' },
      { id: '37-12', title: 'Day 37 - Video 12', link: 'https://example.com/day37/video12' },
      { id: '37-13', title: 'Day 37 - Video 13', link: 'https://example.com/day37/video13' },
      { id: '37-14', title: 'Day 37 - Video 14', link: 'https://example.com/day37/video14' },
      { id: '37-15', title: 'Day 37 - Video 15', link: 'https://example.com/day37/video15' },
      { id: '37-16', title: 'Day 37 - Video 16', link: 'https://example.com/day37/video16' },
      { id: '37-17', title: 'Day 37 - Video 17', link: 'https://example.com/day37/video17' },
      { id: '37-18', title: 'Day 37 - Video 18', link: 'https://example.com/day37/video18' },
      { id: '37-19', title: 'Day 37 - Video 19', link: 'https://example.com/day37/video19' },
      { id: '37-20', title: 'Day 37 - Video 20', link: 'https://example.com/day37/video20' }

    ],
    resources: [
      { id: '37-pdf-1', type: 'PDF', title: 'Day 37 - PDF 1', link: 'https://example.com/day37/resource1' },
      { id: '37-pdf-2', type: 'PDF', title: 'Day 37 - PDF 2', link: 'https://example.com/day37/resource2' },
      { id: '37-pdf-3', type: 'PDF', title: 'Day 37 - PDF 3', link: 'https://example.com/day37/resource3' }

    ],
  },
  {
    id: 38,
    dayNumber: 38,
    title: 'Day 38 Learning Module',
    videos: [
      { id: '38-1', title: 'Day 38 - Video 1', link: 'https://example.com/day38/video1' },
      { id: '38-2', title: 'Day 38 - Video 2', link: 'https://example.com/day38/video2' },
      { id: '38-3', title: 'Day 38 - Video 3', link: 'https://example.com/day38/video3' },
      { id: '38-4', title: 'Day 38 - Video 4', link: 'https://example.com/day38/video4' },
      { id: '38-5', title: 'Day 38 - Video 5', link: 'https://example.com/day38/video5' },
      { id: '38-6', title: 'Day 38 - Video 6', link: 'https://example.com/day38/video6' },
      { id: '38-7', title: 'Day 38 - Video 7', link: 'https://example.com/day38/video7' },
      { id: '38-8', title: 'Day 38 - Video 8', link: 'https://example.com/day38/video8' },
      { id: '38-9', title: 'Day 38 - Video 9', link: 'https://example.com/day38/video9' },
      { id: '38-10', title: 'Day 38 - Video 10', link: 'https://example.com/day38/video10' },
      { id: '38-11', title: 'Day 38 - Video 11', link: 'https://example.com/day38/video11' },
      { id: '38-12', title: 'Day 38 - Video 12', link: 'https://example.com/day38/video12' },
      { id: '38-13', title: 'Day 38 - Video 13', link: 'https://example.com/day38/video13' },
      { id: '38-14', title: 'Day 38 - Video 14', link: 'https://example.com/day38/video14' },
      { id: '38-15', title: 'Day 38 - Video 15', link: 'https://example.com/day38/video15' },
      { id: '38-16', title: 'Day 38 - Video 16', link: 'https://example.com/day38/video16' },
      { id: '38-17', title: 'Day 38 - Video 17', link: 'https://example.com/day38/video17' },
      { id: '38-18', title: 'Day 38 - Video 18', link: 'https://example.com/day38/video18' },
      { id: '38-19', title: 'Day 38 - Video 19', link: 'https://example.com/day38/video19' },
      { id: '38-20', title: 'Day 38 - Video 20', link: 'https://example.com/day38/video20' }

    ],
    resources: [
      { id: '38-pdf-1', type: 'PDF', title: 'Day 38 - PDF 1', link: 'https://example.com/day38/resource1' },
      { id: '38-pdf-2', type: 'PDF', title: 'Day 38 - PDF 2', link: 'https://example.com/day38/resource2' },
      { id: '38-pdf-3', type: 'PDF', title: 'Day 38 - PDF 3', link: 'https://example.com/day38/resource3' }

    ],
  },
  {
    id: 39,
    dayNumber: 39,
    title: 'Day 39 Learning Module',
    videos: [
      { id: '39-1', title: 'Day 39 - Video 1', link: 'https://example.com/day39/video1' },
      { id: '39-2', title: 'Day 39 - Video 2', link: 'https://example.com/day39/video2' },
      { id: '39-3', title: 'Day 39 - Video 3', link: 'https://example.com/day39/video3' },
      { id: '39-4', title: 'Day 39 - Video 4', link: 'https://example.com/day39/video4' },
      { id: '39-5', title: 'Day 39 - Video 5', link: 'https://example.com/day39/video5' },
      { id: '39-6', title: 'Day 39 - Video 6', link: 'https://example.com/day39/video6' },
      { id: '39-7', title: 'Day 39 - Video 7', link: 'https://example.com/day39/video7' },
      { id: '39-8', title: 'Day 39 - Video 8', link: 'https://example.com/day39/video8' },
      { id: '39-9', title: 'Day 39 - Video 9', link: 'https://example.com/day39/video9' },
      { id: '39-10', title: 'Day 39 - Video 10', link: 'https://example.com/day39/video10' },
      { id: '39-11', title: 'Day 39 - Video 11', link: 'https://example.com/day39/video11' },
      { id: '39-12', title: 'Day 39 - Video 12', link: 'https://example.com/day39/video12' },
      { id: '39-13', title: 'Day 39 - Video 13', link: 'https://example.com/day39/video13' },
      { id: '39-14', title: 'Day 39 - Video 14', link: 'https://example.com/day39/video14' },
      { id: '39-15', title: 'Day 39 - Video 15', link: 'https://example.com/day39/video15' },
      { id: '39-16', title: 'Day 39 - Video 16', link: 'https://example.com/day39/video16' },
      { id: '39-17', title: 'Day 39 - Video 17', link: 'https://example.com/day39/video17' },
      { id: '39-18', title: 'Day 39 - Video 18', link: 'https://example.com/day39/video18' },
      { id: '39-19', title: 'Day 39 - Video 19', link: 'https://example.com/day39/video19' },
      { id: '39-20', title: 'Day 39 - Video 20', link: 'https://example.com/day39/video20' }

    ],
    resources: [
      { id: '39-pdf-1', type: 'PDF', title: 'Day 39 - PDF 1', link: 'https://example.com/day39/resource1' },
      { id: '39-pdf-2', type: 'PDF', title: 'Day 39 - PDF 2', link: 'https://example.com/day39/resource2' },
      { id: '39-pdf-3', type: 'PDF', title: 'Day 39 - PDF 3', link: 'https://example.com/day39/resource3' }

    ],
  },
  {
    id: 40,
    dayNumber: 40,
    title: 'Day 40 Learning Module',
    videos: [
      { id: '40-1', title: 'Day 40 - Video 1', link: 'https://example.com/day40/video1' },
      { id: '40-2', title: 'Day 40 - Video 2', link: 'https://example.com/day40/video2' },
      { id: '40-3', title: 'Day 40 - Video 3', link: 'https://example.com/day40/video3' },
      { id: '40-4', title: 'Day 40 - Video 4', link: 'https://example.com/day40/video4' },
      { id: '40-5', title: 'Day 40 - Video 5', link: 'https://example.com/day40/video5' },
      { id: '40-6', title: 'Day 40 - Video 6', link: 'https://example.com/day40/video6' },
      { id: '40-7', title: 'Day 40 - Video 7', link: 'https://example.com/day40/video7' },
      { id: '40-8', title: 'Day 40 - Video 8', link: 'https://example.com/day40/video8' },
      { id: '40-9', title: 'Day 40 - Video 9', link: 'https://example.com/day40/video9' },
      { id: '40-10', title: 'Day 40 - Video 10', link: 'https://example.com/day40/video10' },
      { id: '40-11', title: 'Day 40 - Video 11', link: 'https://example.com/day40/video11' },
      { id: '40-12', title: 'Day 40 - Video 12', link: 'https://example.com/day40/video12' },
      { id: '40-13', title: 'Day 40 - Video 13', link: 'https://example.com/day40/video13' },
      { id: '40-14', title: 'Day 40 - Video 14', link: 'https://example.com/day40/video14' },
      { id: '40-15', title: 'Day 40 - Video 15', link: 'https://example.com/day40/video15' },
      { id: '40-16', title: 'Day 40 - Video 16', link: 'https://example.com/day40/video16' },
      { id: '40-17', title: 'Day 40 - Video 17', link: 'https://example.com/day40/video17' },
      { id: '40-18', title: 'Day 40 - Video 18', link: 'https://example.com/day40/video18' },
      { id: '40-19', title: 'Day 40 - Video 19', link: 'https://example.com/day40/video19' },
      { id: '40-20', title: 'Day 40 - Video 20', link: 'https://example.com/day40/video20' }

    ],
    resources: [
      { id: '40-pdf-1', type: 'PDF', title: 'Day 40 - PDF 1', link: 'https://example.com/day40/resource1' },
      { id: '40-pdf-2', type: 'PDF', title: 'Day 40 - PDF 2', link: 'https://example.com/day40/resource2' },
      { id: '40-pdf-3', type: 'PDF', title: 'Day 40 - PDF 3', link: 'https://example.com/day40/resource3' }

    ],
  },
  {
    id: 41,
    dayNumber: 41,
    title: 'Day 41 Learning Module',
    videos: [
      { id: '41-1', title: 'Day 41 - Video 1', link: 'https://example.com/day41/video1' },
      { id: '41-2', title: 'Day 41 - Video 2', link: 'https://example.com/day41/video2' },
      { id: '41-3', title: 'Day 41 - Video 3', link: 'https://example.com/day41/video3' },
      { id: '41-4', title: 'Day 41 - Video 4', link: 'https://example.com/day41/video4' },
      { id: '41-5', title: 'Day 41 - Video 5', link: 'https://example.com/day41/video5' },
      { id: '41-6', title: 'Day 41 - Video 6', link: 'https://example.com/day41/video6' },
      { id: '41-7', title: 'Day 41 - Video 7', link: 'https://example.com/day41/video7' },
      { id: '41-8', title: 'Day 41 - Video 8', link: 'https://example.com/day41/video8' },
      { id: '41-9', title: 'Day 41 - Video 9', link: 'https://example.com/day41/video9' },
      { id: '41-10', title: 'Day 41 - Video 10', link: 'https://example.com/day41/video10' },
      { id: '41-11', title: 'Day 41 - Video 11', link: 'https://example.com/day41/video11' },
      { id: '41-12', title: 'Day 41 - Video 12', link: 'https://example.com/day41/video12' },
      { id: '41-13', title: 'Day 41 - Video 13', link: 'https://example.com/day41/video13' },
      { id: '41-14', title: 'Day 41 - Video 14', link: 'https://example.com/day41/video14' },
      { id: '41-15', title: 'Day 41 - Video 15', link: 'https://example.com/day41/video15' },
      { id: '41-16', title: 'Day 41 - Video 16', link: 'https://example.com/day41/video16' },
      { id: '41-17', title: 'Day 41 - Video 17', link: 'https://example.com/day41/video17' },
      { id: '41-18', title: 'Day 41 - Video 18', link: 'https://example.com/day41/video18' },
      { id: '41-19', title: 'Day 41 - Video 19', link: 'https://example.com/day41/video19' },
      { id: '41-20', title: 'Day 41 - Video 20', link: 'https://example.com/day41/video20' }

    ],
    resources: [
      { id: '41-pdf-1', type: 'PDF', title: 'Day 41 - PDF 1', link: 'https://example.com/day41/resource1' },
      { id: '41-pdf-2', type: 'PDF', title: 'Day 41 - PDF 2', link: 'https://example.com/day41/resource2' },
      { id: '41-pdf-3', type: 'PDF', title: 'Day 41 - PDF 3', link: 'https://example.com/day41/resource3' }

    ],
  },
  {
    id: 42,
    dayNumber: 42,
    title: 'Day 42 Learning Module',
    videos: [
      { id: '42-1', title: 'Day 42 - Video 1', link: 'https://example.com/day42/video1' },
      { id: '42-2', title: 'Day 42 - Video 2', link: 'https://example.com/day42/video2' },
      { id: '42-3', title: 'Day 42 - Video 3', link: 'https://example.com/day42/video3' },
      { id: '42-4', title: 'Day 42 - Video 4', link: 'https://example.com/day42/video4' },
      { id: '42-5', title: 'Day 42 - Video 5', link: 'https://example.com/day42/video5' },
      { id: '42-6', title: 'Day 42 - Video 6', link: 'https://example.com/day42/video6' },
      { id: '42-7', title: 'Day 42 - Video 7', link: 'https://example.com/day42/video7' },
      { id: '42-8', title: 'Day 42 - Video 8', link: 'https://example.com/day42/video8' },
      { id: '42-9', title: 'Day 42 - Video 9', link: 'https://example.com/day42/video9' },
      { id: '42-10', title: 'Day 42 - Video 10', link: 'https://example.com/day42/video10' },
      { id: '42-11', title: 'Day 42 - Video 11', link: 'https://example.com/day42/video11' },
      { id: '42-12', title: 'Day 42 - Video 12', link: 'https://example.com/day42/video12' },
      { id: '42-13', title: 'Day 42 - Video 13', link: 'https://example.com/day42/video13' },
      { id: '42-14', title: 'Day 42 - Video 14', link: 'https://example.com/day42/video14' },
      { id: '42-15', title: 'Day 42 - Video 15', link: 'https://example.com/day42/video15' },
      { id: '42-16', title: 'Day 42 - Video 16', link: 'https://example.com/day42/video16' },
      { id: '42-17', title: 'Day 42 - Video 17', link: 'https://example.com/day42/video17' },
      { id: '42-18', title: 'Day 42 - Video 18', link: 'https://example.com/day42/video18' },
      { id: '42-19', title: 'Day 42 - Video 19', link: 'https://example.com/day42/video19' },
      { id: '42-20', title: 'Day 42 - Video 20', link: 'https://example.com/day42/video20' }

    ],
    resources: [
      { id: '42-pdf-1', type: 'PDF', title: 'Day 42 - PDF 1', link: 'https://example.com/day42/resource1' },
      { id: '42-pdf-2', type: 'PDF', title: 'Day 42 - PDF 2', link: 'https://example.com/day42/resource2' },
      { id: '42-pdf-3', type: 'PDF', title: 'Day 42 - PDF 3', link: 'https://example.com/day42/resource3' }

    ],
  },
  {
    id: 43,
    dayNumber: 43,
    title: 'Day 43 Learning Module',
    videos: [
      { id: '43-1', title: 'Day 43 - Video 1', link: 'https://example.com/day43/video1' },
      { id: '43-2', title: 'Day 43 - Video 2', link: 'https://example.com/day43/video2' },
      { id: '43-3', title: 'Day 43 - Video 3', link: 'https://example.com/day43/video3' },
      { id: '43-4', title: 'Day 43 - Video 4', link: 'https://example.com/day43/video4' },
      { id: '43-5', title: 'Day 43 - Video 5', link: 'https://example.com/day43/video5' },
      { id: '43-6', title: 'Day 43 - Video 6', link: 'https://example.com/day43/video6' },
      { id: '43-7', title: 'Day 43 - Video 7', link: 'https://example.com/day43/video7' },
      { id: '43-8', title: 'Day 43 - Video 8', link: 'https://example.com/day43/video8' },
      { id: '43-9', title: 'Day 43 - Video 9', link: 'https://example.com/day43/video9' },
      { id: '43-10', title: 'Day 43 - Video 10', link: 'https://example.com/day43/video10' },
      { id: '43-11', title: 'Day 43 - Video 11', link: 'https://example.com/day43/video11' },
      { id: '43-12', title: 'Day 43 - Video 12', link: 'https://example.com/day43/video12' },
      { id: '43-13', title: 'Day 43 - Video 13', link: 'https://example.com/day43/video13' },
      { id: '43-14', title: 'Day 43 - Video 14', link: 'https://example.com/day43/video14' },
      { id: '43-15', title: 'Day 43 - Video 15', link: 'https://example.com/day43/video15' },
      { id: '43-16', title: 'Day 43 - Video 16', link: 'https://example.com/day43/video16' },
      { id: '43-17', title: 'Day 43 - Video 17', link: 'https://example.com/day43/video17' },
      { id: '43-18', title: 'Day 43 - Video 18', link: 'https://example.com/day43/video18' },
      { id: '43-19', title: 'Day 43 - Video 19', link: 'https://example.com/day43/video19' },
      { id: '43-20', title: 'Day 43 - Video 20', link: 'https://example.com/day43/video20' }

    ],
    resources: [
      { id: '43-pdf-1', type: 'PDF', title: 'Day 43 - PDF 1', link: 'https://example.com/day43/resource1' },
      { id: '43-pdf-2', type: 'PDF', title: 'Day 43 - PDF 2', link: 'https://example.com/day43/resource2' },
      { id: '43-pdf-3', type: 'PDF', title: 'Day 43 - PDF 3', link: 'https://example.com/day43/resource3' }

    ],
  },
  {
    id: 44,
    dayNumber: 44,
    title: 'Day 44 Learning Module',
    videos: [
      { id: '44-1', title: 'Day 44 - Video 1', link: 'https://example.com/day44/video1' },
      { id: '44-2', title: 'Day 44 - Video 2', link: 'https://example.com/day44/video2' },
      { id: '44-3', title: 'Day 44 - Video 3', link: 'https://example.com/day44/video3' },
      { id: '44-4', title: 'Day 44 - Video 4', link: 'https://example.com/day44/video4' },
      { id: '44-5', title: 'Day 44 - Video 5', link: 'https://example.com/day44/video5' },
      { id: '44-6', title: 'Day 44 - Video 6', link: 'https://example.com/day44/video6' },
      { id: '44-7', title: 'Day 44 - Video 7', link: 'https://example.com/day44/video7' },
      { id: '44-8', title: 'Day 44 - Video 8', link: 'https://example.com/day44/video8' },
      { id: '44-9', title: 'Day 44 - Video 9', link: 'https://example.com/day44/video9' },
      { id: '44-10', title: 'Day 44 - Video 10', link: 'https://example.com/day44/video10' },
      { id: '44-11', title: 'Day 44 - Video 11', link: 'https://example.com/day44/video11' },
      { id: '44-12', title: 'Day 44 - Video 12', link: 'https://example.com/day44/video12' },
      { id: '44-13', title: 'Day 44 - Video 13', link: 'https://example.com/day44/video13' },
      { id: '44-14', title: 'Day 44 - Video 14', link: 'https://example.com/day44/video14' },
      { id: '44-15', title: 'Day 44 - Video 15', link: 'https://example.com/day44/video15' },
      { id: '44-16', title: 'Day 44 - Video 16', link: 'https://example.com/day44/video16' },
      { id: '44-17', title: 'Day 44 - Video 17', link: 'https://example.com/day44/video17' },
      { id: '44-18', title: 'Day 44 - Video 18', link: 'https://example.com/day44/video18' },
      { id: '44-19', title: 'Day 44 - Video 19', link: 'https://example.com/day44/video19' },
      { id: '44-20', title: 'Day 44 - Video 20', link: 'https://example.com/day44/video20' }

    ],
    resources: [
      { id: '44-pdf-1', type: 'PDF', title: 'Day 44 - PDF 1', link: 'https://example.com/day44/resource1' },
      { id: '44-pdf-2', type: 'PDF', title: 'Day 44 - PDF 2', link: 'https://example.com/day44/resource2' },
      { id: '44-pdf-3', type: 'PDF', title: 'Day 44 - PDF 3', link: 'https://example.com/day44/resource3' }

    ],
  },
  {
    id: 45,
    dayNumber: 45,
    title: 'Day 45 Learning Module',
    videos: [
      { id: '45-1', title: 'Day 45 - Video 1', link: 'https://example.com/day45/video1' },
      { id: '45-2', title: 'Day 45 - Video 2', link: 'https://example.com/day45/video2' },
      { id: '45-3', title: 'Day 45 - Video 3', link: 'https://example.com/day45/video3' },
      { id: '45-4', title: 'Day 45 - Video 4', link: 'https://example.com/day45/video4' },
      { id: '45-5', title: 'Day 45 - Video 5', link: 'https://example.com/day45/video5' },
      { id: '45-6', title: 'Day 45 - Video 6', link: 'https://example.com/day45/video6' },
      { id: '45-7', title: 'Day 45 - Video 7', link: 'https://example.com/day45/video7' },
      { id: '45-8', title: 'Day 45 - Video 8', link: 'https://example.com/day45/video8' },
      { id: '45-9', title: 'Day 45 - Video 9', link: 'https://example.com/day45/video9' },
      { id: '45-10', title: 'Day 45 - Video 10', link: 'https://example.com/day45/video10' },
      { id: '45-11', title: 'Day 45 - Video 11', link: 'https://example.com/day45/video11' },
      { id: '45-12', title: 'Day 45 - Video 12', link: 'https://example.com/day45/video12' },
      { id: '45-13', title: 'Day 45 - Video 13', link: 'https://example.com/day45/video13' },
      { id: '45-14', title: 'Day 45 - Video 14', link: 'https://example.com/day45/video14' },
      { id: '45-15', title: 'Day 45 - Video 15', link: 'https://example.com/day45/video15' },
      { id: '45-16', title: 'Day 45 - Video 16', link: 'https://example.com/day45/video16' },
      { id: '45-17', title: 'Day 45 - Video 17', link: 'https://example.com/day45/video17' },
      { id: '45-18', title: 'Day 45 - Video 18', link: 'https://example.com/day45/video18' },
      { id: '45-19', title: 'Day 45 - Video 19', link: 'https://example.com/day45/video19' },
      { id: '45-20', title: 'Day 45 - Video 20', link: 'https://example.com/day45/video20' }

    ],
    resources: [
      { id: '45-pdf-1', type: 'PDF', title: 'Day 45 - PDF 1', link: 'https://example.com/day45/resource1' },
      { id: '45-pdf-2', type: 'PDF', title: 'Day 45 - PDF 2', link: 'https://example.com/day45/resource2' },
      { id: '45-pdf-3', type: 'PDF', title: 'Day 45 - PDF 3', link: 'https://example.com/day45/resource3' }

    ],
  },
  {
    id: 46,
    dayNumber: 46,
    title: 'Day 46 Learning Module',
    videos: [
      { id: '46-1', title: 'Day 46 - Video 1', link: 'https://example.com/day46/video1' },
      { id: '46-2', title: 'Day 46 - Video 2', link: 'https://example.com/day46/video2' },
      { id: '46-3', title: 'Day 46 - Video 3', link: 'https://example.com/day46/video3' },
      { id: '46-4', title: 'Day 46 - Video 4', link: 'https://example.com/day46/video4' },
      { id: '46-5', title: 'Day 46 - Video 5', link: 'https://example.com/day46/video5' },
      { id: '46-6', title: 'Day 46 - Video 6', link: 'https://example.com/day46/video6' },
      { id: '46-7', title: 'Day 46 - Video 7', link: 'https://example.com/day46/video7' },
      { id: '46-8', title: 'Day 46 - Video 8', link: 'https://example.com/day46/video8' },
      { id: '46-9', title: 'Day 46 - Video 9', link: 'https://example.com/day46/video9' },
      { id: '46-10', title: 'Day 46 - Video 10', link: 'https://example.com/day46/video10' },
      { id: '46-11', title: 'Day 46 - Video 11', link: 'https://example.com/day46/video11' },
      { id: '46-12', title: 'Day 46 - Video 12', link: 'https://example.com/day46/video12' },
      { id: '46-13', title: 'Day 46 - Video 13', link: 'https://example.com/day46/video13' },
      { id: '46-14', title: 'Day 46 - Video 14', link: 'https://example.com/day46/video14' },
      { id: '46-15', title: 'Day 46 - Video 15', link: 'https://example.com/day46/video15' },
      { id: '46-16', title: 'Day 46 - Video 16', link: 'https://example.com/day46/video16' },
      { id: '46-17', title: 'Day 46 - Video 17', link: 'https://example.com/day46/video17' },
      { id: '46-18', title: 'Day 46 - Video 18', link: 'https://example.com/day46/video18' },
      { id: '46-19', title: 'Day 46 - Video 19', link: 'https://example.com/day46/video19' },
      { id: '46-20', title: 'Day 46 - Video 20', link: 'https://example.com/day46/video20' }

    ],
    resources: [
      { id: '46-pdf-1', type: 'PDF', title: 'Day 46 - PDF 1', link: 'https://example.com/day46/resource1' },
      { id: '46-pdf-2', type: 'PDF', title: 'Day 46 - PDF 2', link: 'https://example.com/day46/resource2' },
      { id: '46-pdf-3', type: 'PDF', title: 'Day 46 - PDF 3', link: 'https://example.com/day46/resource3' }

    ],
  },
  {
    id: 47,
    dayNumber: 47,
    title: 'Day 47 Learning Module',
    videos: [
      { id: '47-1', title: 'Day 47 - Video 1', link: 'https://example.com/day47/video1' },
      { id: '47-2', title: 'Day 47 - Video 2', link: 'https://example.com/day47/video2' },
      { id: '47-3', title: 'Day 47 - Video 3', link: 'https://example.com/day47/video3' },
      { id: '47-4', title: 'Day 47 - Video 4', link: 'https://example.com/day47/video4' },
      { id: '47-5', title: 'Day 47 - Video 5', link: 'https://example.com/day47/video5' },
      { id: '47-6', title: 'Day 47 - Video 6', link: 'https://example.com/day47/video6' },
      { id: '47-7', title: 'Day 47 - Video 7', link: 'https://example.com/day47/video7' },
      { id: '47-8', title: 'Day 47 - Video 8', link: 'https://example.com/day47/video8' },
      { id: '47-9', title: 'Day 47 - Video 9', link: 'https://example.com/day47/video9' },
      { id: '47-10', title: 'Day 47 - Video 10', link: 'https://example.com/day47/video10' },
      { id: '47-11', title: 'Day 47 - Video 11', link: 'https://example.com/day47/video11' },
      { id: '47-12', title: 'Day 47 - Video 12', link: 'https://example.com/day47/video12' },
      { id: '47-13', title: 'Day 47 - Video 13', link: 'https://example.com/day47/video13' },
      { id: '47-14', title: 'Day 47 - Video 14', link: 'https://example.com/day47/video14' },
      { id: '47-15', title: 'Day 47 - Video 15', link: 'https://example.com/day47/video15' },
      { id: '47-16', title: 'Day 47 - Video 16', link: 'https://example.com/day47/video16' },
      { id: '47-17', title: 'Day 47 - Video 17', link: 'https://example.com/day47/video17' },
      { id: '47-18', title: 'Day 47 - Video 18', link: 'https://example.com/day47/video18' },
      { id: '47-19', title: 'Day 47 - Video 19', link: 'https://example.com/day47/video19' },
      { id: '47-20', title: 'Day 47 - Video 20', link: 'https://example.com/day47/video20' }

    ],
    resources: [
      { id: '47-pdf-1', type: 'PDF', title: 'Day 47 - PDF 1', link: 'https://example.com/day47/resource1' },
      { id: '47-pdf-2', type: 'PDF', title: 'Day 47 - PDF 2', link: 'https://example.com/day47/resource2' },
      { id: '47-pdf-3', type: 'PDF', title: 'Day 47 - PDF 3', link: 'https://example.com/day47/resource3' }

    ],
  },
  {
    id: 48,
    dayNumber: 48,
    title: 'Day 48 Learning Module',
    videos: [
      { id: '48-1', title: 'Day 48 - Video 1', link: 'https://example.com/day48/video1' },
      { id: '48-2', title: 'Day 48 - Video 2', link: 'https://example.com/day48/video2' },
      { id: '48-3', title: 'Day 48 - Video 3', link: 'https://example.com/day48/video3' },
      { id: '48-4', title: 'Day 48 - Video 4', link: 'https://example.com/day48/video4' },
      { id: '48-5', title: 'Day 48 - Video 5', link: 'https://example.com/day48/video5' },
      { id: '48-6', title: 'Day 48 - Video 6', link: 'https://example.com/day48/video6' },
      { id: '48-7', title: 'Day 48 - Video 7', link: 'https://example.com/day48/video7' },
      { id: '48-8', title: 'Day 48 - Video 8', link: 'https://example.com/day48/video8' },
      { id: '48-9', title: 'Day 48 - Video 9', link: 'https://example.com/day48/video9' },
      { id: '48-10', title: 'Day 48 - Video 10', link: 'https://example.com/day48/video10' },
      { id: '48-11', title: 'Day 48 - Video 11', link: 'https://example.com/day48/video11' },
      { id: '48-12', title: 'Day 48 - Video 12', link: 'https://example.com/day48/video12' },
      { id: '48-13', title: 'Day 48 - Video 13', link: 'https://example.com/day48/video13' },
      { id: '48-14', title: 'Day 48 - Video 14', link: 'https://example.com/day48/video14' },
      { id: '48-15', title: 'Day 48 - Video 15', link: 'https://example.com/day48/video15' },
      { id: '48-16', title: 'Day 48 - Video 16', link: 'https://example.com/day48/video16' },
      { id: '48-17', title: 'Day 48 - Video 17', link: 'https://example.com/day48/video17' },
      { id: '48-18', title: 'Day 48 - Video 18', link: 'https://example.com/day48/video18' },
      { id: '48-19', title: 'Day 48 - Video 19', link: 'https://example.com/day48/video19' },
      { id: '48-20', title: 'Day 48 - Video 20', link: 'https://example.com/day48/video20' }

    ],
    resources: [
      { id: '48-pdf-1', type: 'PDF', title: 'Day 48 - PDF 1', link: 'https://example.com/day48/resource1' },
      { id: '48-pdf-2', type: 'PDF', title: 'Day 48 - PDF 2', link: 'https://example.com/day48/resource2' },
      { id: '48-pdf-3', type: 'PDF', title: 'Day 48 - PDF 3', link: 'https://example.com/day48/resource3' }

    ],
  },
  {
    id: 49,
    dayNumber: 49,
    title: 'Day 49 Learning Module',
    videos: [
      { id: '49-1', title: 'Day 49 - Video 1', link: 'https://example.com/day49/video1' },
      { id: '49-2', title: 'Day 49 - Video 2', link: 'https://example.com/day49/video2' },
      { id: '49-3', title: 'Day 49 - Video 3', link: 'https://example.com/day49/video3' },
      { id: '49-4', title: 'Day 49 - Video 4', link: 'https://example.com/day49/video4' },
      { id: '49-5', title: 'Day 49 - Video 5', link: 'https://example.com/day49/video5' },
      { id: '49-6', title: 'Day 49 - Video 6', link: 'https://example.com/day49/video6' },
      { id: '49-7', title: 'Day 49 - Video 7', link: 'https://example.com/day49/video7' },
      { id: '49-8', title: 'Day 49 - Video 8', link: 'https://example.com/day49/video8' },
      { id: '49-9', title: 'Day 49 - Video 9', link: 'https://example.com/day49/video9' },
      { id: '49-10', title: 'Day 49 - Video 10', link: 'https://example.com/day49/video10' },
      { id: '49-11', title: 'Day 49 - Video 11', link: 'https://example.com/day49/video11' },
      { id: '49-12', title: 'Day 49 - Video 12', link: 'https://example.com/day49/video12' },
      { id: '49-13', title: 'Day 49 - Video 13', link: 'https://example.com/day49/video13' },
      { id: '49-14', title: 'Day 49 - Video 14', link: 'https://example.com/day49/video14' },
      { id: '49-15', title: 'Day 49 - Video 15', link: 'https://example.com/day49/video15' },
      { id: '49-16', title: 'Day 49 - Video 16', link: 'https://example.com/day49/video16' },
      { id: '49-17', title: 'Day 49 - Video 17', link: 'https://example.com/day49/video17' },
      { id: '49-18', title: 'Day 49 - Video 18', link: 'https://example.com/day49/video18' },
      { id: '49-19', title: 'Day 49 - Video 19', link: 'https://example.com/day49/video19' },
      { id: '49-20', title: 'Day 49 - Video 20', link: 'https://example.com/day49/video20' }

    ],
    resources: [
      { id: '49-pdf-1', type: 'PDF', title: 'Day 49 - PDF 1', link: 'https://example.com/day49/resource1' },
      { id: '49-pdf-2', type: 'PDF', title: 'Day 49 - PDF 2', link: 'https://example.com/day49/resource2' },
      { id: '49-pdf-3', type: 'PDF', title: 'Day 49 - PDF 3', link: 'https://example.com/day49/resource3' }

    ],
  },
  {
    id: 50,
    dayNumber: 50,
    title: 'Day 50 Learning Module',
    videos: [
      { id: '50-1', title: 'Day 50 - Video 1', link: 'https://example.com/day50/video1' },
      { id: '50-2', title: 'Day 50 - Video 2', link: 'https://example.com/day50/video2' },
      { id: '50-3', title: 'Day 50 - Video 3', link: 'https://example.com/day50/video3' },
      { id: '50-4', title: 'Day 50 - Video 4', link: 'https://example.com/day50/video4' },
      { id: '50-5', title: 'Day 50 - Video 5', link: 'https://example.com/day50/video5' },
      { id: '50-6', title: 'Day 50 - Video 6', link: 'https://example.com/day50/video6' },
      { id: '50-7', title: 'Day 50 - Video 7', link: 'https://example.com/day50/video7' },
      { id: '50-8', title: 'Day 50 - Video 8', link: 'https://example.com/day50/video8' },
      { id: '50-9', title: 'Day 50 - Video 9', link: 'https://example.com/day50/video9' },
      { id: '50-10', title: 'Day 50 - Video 10', link: 'https://example.com/day50/video10' },
      { id: '50-11', title: 'Day 50 - Video 11', link: 'https://example.com/day50/video11' },
      { id: '50-12', title: 'Day 50 - Video 12', link: 'https://example.com/day50/video12' },
      { id: '50-13', title: 'Day 50 - Video 13', link: 'https://example.com/day50/video13' },
      { id: '50-14', title: 'Day 50 - Video 14', link: 'https://example.com/day50/video14' },
      { id: '50-15', title: 'Day 50 - Video 15', link: 'https://example.com/day50/video15' },
      { id: '50-16', title: 'Day 50 - Video 16', link: 'https://example.com/day50/video16' },
      { id: '50-17', title: 'Day 50 - Video 17', link: 'https://example.com/day50/video17' },
      { id: '50-18', title: 'Day 50 - Video 18', link: 'https://example.com/day50/video18' },
      { id: '50-19', title: 'Day 50 - Video 19', link: 'https://example.com/day50/video19' },
      { id: '50-20', title: 'Day 50 - Video 20', link: 'https://example.com/day50/video20' }

    ],
    resources: [
      { id: '50-pdf-1', type: 'PDF', title: 'Day 50 - PDF 1', link: 'https://example.com/day50/resource1' },
      { id: '50-pdf-2', type: 'PDF', title: 'Day 50 - PDF 2', link: 'https://example.com/day50/resource2' },
      { id: '50-pdf-3', type: 'PDF', title: 'Day 50 - PDF 3', link: 'https://example.com/day50/resource3' }

    ],
  },
  {
    id: 51,
    dayNumber: 51,
    title: 'Day 51 Learning Module',
    videos: [
      { id: '51-1', title: 'Day 51 - Video 1', link: 'https://example.com/day51/video1' },
      { id: '51-2', title: 'Day 51 - Video 2', link: 'https://example.com/day51/video2' },
      { id: '51-3', title: 'Day 51 - Video 3', link: 'https://example.com/day51/video3' },
      { id: '51-4', title: 'Day 51 - Video 4', link: 'https://example.com/day51/video4' },
      { id: '51-5', title: 'Day 51 - Video 5', link: 'https://example.com/day51/video5' },
      { id: '51-6', title: 'Day 51 - Video 6', link: 'https://example.com/day51/video6' },
      { id: '51-7', title: 'Day 51 - Video 7', link: 'https://example.com/day51/video7' },
      { id: '51-8', title: 'Day 51 - Video 8', link: 'https://example.com/day51/video8' },
      { id: '51-9', title: 'Day 51 - Video 9', link: 'https://example.com/day51/video9' },
      { id: '51-10', title: 'Day 51 - Video 10', link: 'https://example.com/day51/video10' },
      { id: '51-11', title: 'Day 51 - Video 11', link: 'https://example.com/day51/video11' },
      { id: '51-12', title: 'Day 51 - Video 12', link: 'https://example.com/day51/video12' },
      { id: '51-13', title: 'Day 51 - Video 13', link: 'https://example.com/day51/video13' },
      { id: '51-14', title: 'Day 51 - Video 14', link: 'https://example.com/day51/video14' },
      { id: '51-15', title: 'Day 51 - Video 15', link: 'https://example.com/day51/video15' },
      { id: '51-16', title: 'Day 51 - Video 16', link: 'https://example.com/day51/video16' },
      { id: '51-17', title: 'Day 51 - Video 17', link: 'https://example.com/day51/video17' },
      { id: '51-18', title: 'Day 51 - Video 18', link: 'https://example.com/day51/video18' },
      { id: '51-19', title: 'Day 51 - Video 19', link: 'https://example.com/day51/video19' },
      { id: '51-20', title: 'Day 51 - Video 20', link: 'https://example.com/day51/video20' }

    ],
    resources: [
      { id: '51-pdf-1', type: 'PDF', title: 'Day 51 - PDF 1', link: 'https://example.com/day51/resource1' },
      { id: '51-pdf-2', type: 'PDF', title: 'Day 51 - PDF 2', link: 'https://example.com/day51/resource2' },
      { id: '51-pdf-3', type: 'PDF', title: 'Day 51 - PDF 3', link: 'https://example.com/day51/resource3' }

    ],
  },
  {
    id: 52,
    dayNumber: 52,
    title: 'Day 52 Learning Module',
    videos: [
      { id: '52-1', title: 'Day 52 - Video 1', link: 'https://example.com/day52/video1' },
      { id: '52-2', title: 'Day 52 - Video 2', link: 'https://example.com/day52/video2' },
      { id: '52-3', title: 'Day 52 - Video 3', link: 'https://example.com/day52/video3' },
      { id: '52-4', title: 'Day 52 - Video 4', link: 'https://example.com/day52/video4' },
      { id: '52-5', title: 'Day 52 - Video 5', link: 'https://example.com/day52/video5' },
      { id: '52-6', title: 'Day 52 - Video 6', link: 'https://example.com/day52/video6' },
      { id: '52-7', title: 'Day 52 - Video 7', link: 'https://example.com/day52/video7' },
      { id: '52-8', title: 'Day 52 - Video 8', link: 'https://example.com/day52/video8' },
      { id: '52-9', title: 'Day 52 - Video 9', link: 'https://example.com/day52/video9' },
      { id: '52-10', title: 'Day 52 - Video 10', link: 'https://example.com/day52/video10' },
      { id: '52-11', title: 'Day 52 - Video 11', link: 'https://example.com/day52/video11' },
      { id: '52-12', title: 'Day 52 - Video 12', link: 'https://example.com/day52/video12' },
      { id: '52-13', title: 'Day 52 - Video 13', link: 'https://example.com/day52/video13' },
      { id: '52-14', title: 'Day 52 - Video 14', link: 'https://example.com/day52/video14' },
      { id: '52-15', title: 'Day 52 - Video 15', link: 'https://example.com/day52/video15' },
      { id: '52-16', title: 'Day 52 - Video 16', link: 'https://example.com/day52/video16' },
      { id: '52-17', title: 'Day 52 - Video 17', link: 'https://example.com/day52/video17' },
      { id: '52-18', title: 'Day 52 - Video 18', link: 'https://example.com/day52/video18' },
      { id: '52-19', title: 'Day 52 - Video 19', link: 'https://example.com/day52/video19' },
      { id: '52-20', title: 'Day 52 - Video 20', link: 'https://example.com/day52/video20' }

    ],
    resources: [
      { id: '52-pdf-1', type: 'PDF', title: 'Day 52 - PDF 1', link: 'https://example.com/day52/resource1' },
      { id: '52-pdf-2', type: 'PDF', title: 'Day 52 - PDF 2', link: 'https://example.com/day52/resource2' },
      { id: '52-pdf-3', type: 'PDF', title: 'Day 52 - PDF 3', link: 'https://example.com/day52/resource3' }

    ],
  },
  {
    id: 53,
    dayNumber: 53,
    title: 'Day 53 Learning Module',
    videos: [
      { id: '53-1', title: 'Day 53 - Video 1', link: 'https://example.com/day53/video1' },
      { id: '53-2', title: 'Day 53 - Video 2', link: 'https://example.com/day53/video2' },
      { id: '53-3', title: 'Day 53 - Video 3', link: 'https://example.com/day53/video3' },
      { id: '53-4', title: 'Day 53 - Video 4', link: 'https://example.com/day53/video4' },
      { id: '53-5', title: 'Day 53 - Video 5', link: 'https://example.com/day53/video5' },
      { id: '53-6', title: 'Day 53 - Video 6', link: 'https://example.com/day53/video6' },
      { id: '53-7', title: 'Day 53 - Video 7', link: 'https://example.com/day53/video7' },
      { id: '53-8', title: 'Day 53 - Video 8', link: 'https://example.com/day53/video8' },
      { id: '53-9', title: 'Day 53 - Video 9', link: 'https://example.com/day53/video9' },
      { id: '53-10', title: 'Day 53 - Video 10', link: 'https://example.com/day53/video10' },
      { id: '53-11', title: 'Day 53 - Video 11', link: 'https://example.com/day53/video11' },
      { id: '53-12', title: 'Day 53 - Video 12', link: 'https://example.com/day53/video12' },
      { id: '53-13', title: 'Day 53 - Video 13', link: 'https://example.com/day53/video13' },
      { id: '53-14', title: 'Day 53 - Video 14', link: 'https://example.com/day53/video14' },
      { id: '53-15', title: 'Day 53 - Video 15', link: 'https://example.com/day53/video15' },
      { id: '53-16', title: 'Day 53 - Video 16', link: 'https://example.com/day53/video16' },
      { id: '53-17', title: 'Day 53 - Video 17', link: 'https://example.com/day53/video17' },
      { id: '53-18', title: 'Day 53 - Video 18', link: 'https://example.com/day53/video18' },
      { id: '53-19', title: 'Day 53 - Video 19', link: 'https://example.com/day53/video19' },
      { id: '53-20', title: 'Day 53 - Video 20', link: 'https://example.com/day53/video20' }

    ],
    resources: [
      { id: '53-pdf-1', type: 'PDF', title: 'Day 53 - PDF 1', link: 'https://example.com/day53/resource1' },
      { id: '53-pdf-2', type: 'PDF', title: 'Day 53 - PDF 2', link: 'https://example.com/day53/resource2' },
      { id: '53-pdf-3', type: 'PDF', title: 'Day 53 - PDF 3', link: 'https://example.com/day53/resource3' }

    ],
  },
  {
    id: 54,
    dayNumber: 54,
    title: 'Day 54 Learning Module',
    videos: [
      { id: '54-1', title: 'Day 54 - Video 1', link: 'https://example.com/day54/video1' },
      { id: '54-2', title: 'Day 54 - Video 2', link: 'https://example.com/day54/video2' },
      { id: '54-3', title: 'Day 54 - Video 3', link: 'https://example.com/day54/video3' },
      { id: '54-4', title: 'Day 54 - Video 4', link: 'https://example.com/day54/video4' },
      { id: '54-5', title: 'Day 54 - Video 5', link: 'https://example.com/day54/video5' },
      { id: '54-6', title: 'Day 54 - Video 6', link: 'https://example.com/day54/video6' },
      { id: '54-7', title: 'Day 54 - Video 7', link: 'https://example.com/day54/video7' },
      { id: '54-8', title: 'Day 54 - Video 8', link: 'https://example.com/day54/video8' },
      { id: '54-9', title: 'Day 54 - Video 9', link: 'https://example.com/day54/video9' },
      { id: '54-10', title: 'Day 54 - Video 10', link: 'https://example.com/day54/video10' },
      { id: '54-11', title: 'Day 54 - Video 11', link: 'https://example.com/day54/video11' },
      { id: '54-12', title: 'Day 54 - Video 12', link: 'https://example.com/day54/video12' },
      { id: '54-13', title: 'Day 54 - Video 13', link: 'https://example.com/day54/video13' },
      { id: '54-14', title: 'Day 54 - Video 14', link: 'https://example.com/day54/video14' },
      { id: '54-15', title: 'Day 54 - Video 15', link: 'https://example.com/day54/video15' },
      { id: '54-16', title: 'Day 54 - Video 16', link: 'https://example.com/day54/video16' },
      { id: '54-17', title: 'Day 54 - Video 17', link: 'https://example.com/day54/video17' },
      { id: '54-18', title: 'Day 54 - Video 18', link: 'https://example.com/day54/video18' },
      { id: '54-19', title: 'Day 54 - Video 19', link: 'https://example.com/day54/video19' },
      { id: '54-20', title: 'Day 54 - Video 20', link: 'https://example.com/day54/video20' }

    ],
    resources: [
      { id: '54-pdf-1', type: 'PDF', title: 'Day 54 - PDF 1', link: 'https://example.com/day54/resource1' },
      { id: '54-pdf-2', type: 'PDF', title: 'Day 54 - PDF 2', link: 'https://example.com/day54/resource2' },
      { id: '54-pdf-3', type: 'PDF', title: 'Day 54 - PDF 3', link: 'https://example.com/day54/resource3' }

    ],
  },
  {
    id: 55,
    dayNumber: 55,
    title: 'Day 55 Learning Module',
    videos: [
      { id: '55-1', title: 'Day 55 - Video 1', link: 'https://example.com/day55/video1' },
      { id: '55-2', title: 'Day 55 - Video 2', link: 'https://example.com/day55/video2' },
      { id: '55-3', title: 'Day 55 - Video 3', link: 'https://example.com/day55/video3' },
      { id: '55-4', title: 'Day 55 - Video 4', link: 'https://example.com/day55/video4' },
      { id: '55-5', title: 'Day 55 - Video 5', link: 'https://example.com/day55/video5' },
      { id: '55-6', title: 'Day 55 - Video 6', link: 'https://example.com/day55/video6' },
      { id: '55-7', title: 'Day 55 - Video 7', link: 'https://example.com/day55/video7' },
      { id: '55-8', title: 'Day 55 - Video 8', link: 'https://example.com/day55/video8' },
      { id: '55-9', title: 'Day 55 - Video 9', link: 'https://example.com/day55/video9' },
      { id: '55-10', title: 'Day 55 - Video 10', link: 'https://example.com/day55/video10' },
      { id: '55-11', title: 'Day 55 - Video 11', link: 'https://example.com/day55/video11' },
      { id: '55-12', title: 'Day 55 - Video 12', link: 'https://example.com/day55/video12' },
      { id: '55-13', title: 'Day 55 - Video 13', link: 'https://example.com/day55/video13' },
      { id: '55-14', title: 'Day 55 - Video 14', link: 'https://example.com/day55/video14' },
      { id: '55-15', title: 'Day 55 - Video 15', link: 'https://example.com/day55/video15' },
      { id: '55-16', title: 'Day 55 - Video 16', link: 'https://example.com/day55/video16' },
      { id: '55-17', title: 'Day 55 - Video 17', link: 'https://example.com/day55/video17' },
      { id: '55-18', title: 'Day 55 - Video 18', link: 'https://example.com/day55/video18' },
      { id: '55-19', title: 'Day 55 - Video 19', link: 'https://example.com/day55/video19' },
      { id: '55-20', title: 'Day 55 - Video 20', link: 'https://example.com/day55/video20' }

    ],
    resources: [
      { id: '55-pdf-1', type: 'PDF', title: 'Day 55 - PDF 1', link: 'https://example.com/day55/resource1' },
      { id: '55-pdf-2', type: 'PDF', title: 'Day 55 - PDF 2', link: 'https://example.com/day55/resource2' },
      { id: '55-pdf-3', type: 'PDF', title: 'Day 55 - PDF 3', link: 'https://example.com/day55/resource3' }

    ],
  },
  {
    id: 56,
    dayNumber: 56,
    title: 'Day 56 Learning Module',
    videos: [
      { id: '56-1', title: 'Day 56 - Video 1', link: 'https://example.com/day56/video1' },
      { id: '56-2', title: 'Day 56 - Video 2', link: 'https://example.com/day56/video2' },
      { id: '56-3', title: 'Day 56 - Video 3', link: 'https://example.com/day56/video3' },
      { id: '56-4', title: 'Day 56 - Video 4', link: 'https://example.com/day56/video4' },
      { id: '56-5', title: 'Day 56 - Video 5', link: 'https://example.com/day56/video5' },
      { id: '56-6', title: 'Day 56 - Video 6', link: 'https://example.com/day56/video6' },
      { id: '56-7', title: 'Day 56 - Video 7', link: 'https://example.com/day56/video7' },
      { id: '56-8', title: 'Day 56 - Video 8', link: 'https://example.com/day56/video8' },
      { id: '56-9', title: 'Day 56 - Video 9', link: 'https://example.com/day56/video9' },
      { id: '56-10', title: 'Day 56 - Video 10', link: 'https://example.com/day56/video10' },
      { id: '56-11', title: 'Day 56 - Video 11', link: 'https://example.com/day56/video11' },
      { id: '56-12', title: 'Day 56 - Video 12', link: 'https://example.com/day56/video12' },
      { id: '56-13', title: 'Day 56 - Video 13', link: 'https://example.com/day56/video13' },
      { id: '56-14', title: 'Day 56 - Video 14', link: 'https://example.com/day56/video14' },
      { id: '56-15', title: 'Day 56 - Video 15', link: 'https://example.com/day56/video15' },
      { id: '56-16', title: 'Day 56 - Video 16', link: 'https://example.com/day56/video16' },
      { id: '56-17', title: 'Day 56 - Video 17', link: 'https://example.com/day56/video17' },
      { id: '56-18', title: 'Day 56 - Video 18', link: 'https://example.com/day56/video18' },
      { id: '56-19', title: 'Day 56 - Video 19', link: 'https://example.com/day56/video19' },
      { id: '56-20', title: 'Day 56 - Video 20', link: 'https://example.com/day56/video20' }

    ],
    resources: [
      { id: '56-pdf-1', type: 'PDF', title: 'Day 56 - PDF 1', link: 'https://example.com/day56/resource1' },
      { id: '56-pdf-2', type: 'PDF', title: 'Day 56 - PDF 2', link: 'https://example.com/day56/resource2' },
      { id: '56-pdf-3', type: 'PDF', title: 'Day 56 - PDF 3', link: 'https://example.com/day56/resource3' }

    ],
  },
  {
    id: 57,
    dayNumber: 57,
    title: 'Day 57 Learning Module',
    videos: [
      { id: '57-1', title: 'Day 57 - Video 1', link: 'https://example.com/day57/video1' },
      { id: '57-2', title: 'Day 57 - Video 2', link: 'https://example.com/day57/video2' },
      { id: '57-3', title: 'Day 57 - Video 3', link: 'https://example.com/day57/video3' },
      { id: '57-4', title: 'Day 57 - Video 4', link: 'https://example.com/day57/video4' },
      { id: '57-5', title: 'Day 57 - Video 5', link: 'https://example.com/day57/video5' },
      { id: '57-6', title: 'Day 57 - Video 6', link: 'https://example.com/day57/video6' },
      { id: '57-7', title: 'Day 57 - Video 7', link: 'https://example.com/day57/video7' },
      { id: '57-8', title: 'Day 57 - Video 8', link: 'https://example.com/day57/video8' },
      { id: '57-9', title: 'Day 57 - Video 9', link: 'https://example.com/day57/video9' },
      { id: '57-10', title: 'Day 57 - Video 10', link: 'https://example.com/day57/video10' },
      { id: '57-11', title: 'Day 57 - Video 11', link: 'https://example.com/day57/video11' },
      { id: '57-12', title: 'Day 57 - Video 12', link: 'https://example.com/day57/video12' },
      { id: '57-13', title: 'Day 57 - Video 13', link: 'https://example.com/day57/video13' },
      { id: '57-14', title: 'Day 57 - Video 14', link: 'https://example.com/day57/video14' },
      { id: '57-15', title: 'Day 57 - Video 15', link: 'https://example.com/day57/video15' },
      { id: '57-16', title: 'Day 57 - Video 16', link: 'https://example.com/day57/video16' },
      { id: '57-17', title: 'Day 57 - Video 17', link: 'https://example.com/day57/video17' },
      { id: '57-18', title: 'Day 57 - Video 18', link: 'https://example.com/day57/video18' },
      { id: '57-19', title: 'Day 57 - Video 19', link: 'https://example.com/day57/video19' },
      { id: '57-20', title: 'Day 57 - Video 20', link: 'https://example.com/day57/video20' }

    ],
    resources: [
      { id: '57-pdf-1', type: 'PDF', title: 'Day 57 - PDF 1', link: 'https://example.com/day57/resource1' },
      { id: '57-pdf-2', type: 'PDF', title: 'Day 57 - PDF 2', link: 'https://example.com/day57/resource2' },
      { id: '57-pdf-3', type: 'PDF', title: 'Day 57 - PDF 3', link: 'https://example.com/day57/resource3' }

    ],
  },
  {
    id: 58,
    dayNumber: 58,
    title: 'Day 58 Learning Module',
    videos: [
      { id: '58-1', title: 'Day 58 - Video 1', link: 'https://example.com/day58/video1' },
      { id: '58-2', title: 'Day 58 - Video 2', link: 'https://example.com/day58/video2' },
      { id: '58-3', title: 'Day 58 - Video 3', link: 'https://example.com/day58/video3' },
      { id: '58-4', title: 'Day 58 - Video 4', link: 'https://example.com/day58/video4' },
      { id: '58-5', title: 'Day 58 - Video 5', link: 'https://example.com/day58/video5' },
      { id: '58-6', title: 'Day 58 - Video 6', link: 'https://example.com/day58/video6' },
      { id: '58-7', title: 'Day 58 - Video 7', link: 'https://example.com/day58/video7' },
      { id: '58-8', title: 'Day 58 - Video 8', link: 'https://example.com/day58/video8' },
      { id: '58-9', title: 'Day 58 - Video 9', link: 'https://example.com/day58/video9' },
      { id: '58-10', title: 'Day 58 - Video 10', link: 'https://example.com/day58/video10' },
      { id: '58-11', title: 'Day 58 - Video 11', link: 'https://example.com/day58/video11' },
      { id: '58-12', title: 'Day 58 - Video 12', link: 'https://example.com/day58/video12' },
      { id: '58-13', title: 'Day 58 - Video 13', link: 'https://example.com/day58/video13' },
      { id: '58-14', title: 'Day 58 - Video 14', link: 'https://example.com/day58/video14' },
      { id: '58-15', title: 'Day 58 - Video 15', link: 'https://example.com/day58/video15' },
      { id: '58-16', title: 'Day 58 - Video 16', link: 'https://example.com/day58/video16' },
      { id: '58-17', title: 'Day 58 - Video 17', link: 'https://example.com/day58/video17' },
      { id: '58-18', title: 'Day 58 - Video 18', link: 'https://example.com/day58/video18' },
      { id: '58-19', title: 'Day 58 - Video 19', link: 'https://example.com/day58/video19' },
      { id: '58-20', title: 'Day 58 - Video 20', link: 'https://example.com/day58/video20' }

    ],
    resources: [
      { id: '58-pdf-1', type: 'PDF', title: 'Day 58 - PDF 1', link: 'https://example.com/day58/resource1' },
      { id: '58-pdf-2', type: 'PDF', title: 'Day 58 - PDF 2', link: 'https://example.com/day58/resource2' },
      { id: '58-pdf-3', type: 'PDF', title: 'Day 58 - PDF 3', link: 'https://example.com/day58/resource3' }

    ],
  },
  {
    id: 59,
    dayNumber: 59,
    title: 'Day 59 Learning Module',
    videos: [
      { id: '59-1', title: 'Day 59 - Video 1', link: 'https://example.com/day59/video1' },
      { id: '59-2', title: 'Day 59 - Video 2', link: 'https://example.com/day59/video2' },
      { id: '59-3', title: 'Day 59 - Video 3', link: 'https://example.com/day59/video3' },
      { id: '59-4', title: 'Day 59 - Video 4', link: 'https://example.com/day59/video4' },
      { id: '59-5', title: 'Day 59 - Video 5', link: 'https://example.com/day59/video5' },
      { id: '59-6', title: 'Day 59 - Video 6', link: 'https://example.com/day59/video6' },
      { id: '59-7', title: 'Day 59 - Video 7', link: 'https://example.com/day59/video7' },
      { id: '59-8', title: 'Day 59 - Video 8', link: 'https://example.com/day59/video8' },
      { id: '59-9', title: 'Day 59 - Video 9', link: 'https://example.com/day59/video9' },
      { id: '59-10', title: 'Day 59 - Video 10', link: 'https://example.com/day59/video10' },
      { id: '59-11', title: 'Day 59 - Video 11', link: 'https://example.com/day59/video11' },
      { id: '59-12', title: 'Day 59 - Video 12', link: 'https://example.com/day59/video12' },
      { id: '59-13', title: 'Day 59 - Video 13', link: 'https://example.com/day59/video13' },
      { id: '59-14', title: 'Day 59 - Video 14', link: 'https://example.com/day59/video14' },
      { id: '59-15', title: 'Day 59 - Video 15', link: 'https://example.com/day59/video15' },
      { id: '59-16', title: 'Day 59 - Video 16', link: 'https://example.com/day59/video16' },
      { id: '59-17', title: 'Day 59 - Video 17', link: 'https://example.com/day59/video17' },
      { id: '59-18', title: 'Day 59 - Video 18', link: 'https://example.com/day59/video18' },
      { id: '59-19', title: 'Day 59 - Video 19', link: 'https://example.com/day59/video19' },
      { id: '59-20', title: 'Day 59 - Video 20', link: 'https://example.com/day59/video20' }

    ],
    resources: [
      { id: '59-pdf-1', type: 'PDF', title: 'Day 59 - PDF 1', link: 'https://example.com/day59/resource1' },
      { id: '59-pdf-2', type: 'PDF', title: 'Day 59 - PDF 2', link: 'https://example.com/day59/resource2' },
      { id: '59-pdf-3', type: 'PDF', title: 'Day 59 - PDF 3', link: 'https://example.com/day59/resource3' }

    ],
  },
  {
    id: 60,
    dayNumber: 60,
    title: 'Day 60 Learning Module',
    videos: [
      { id: '60-1', title: 'Day 60 - Video 1', link: 'https://example.com/day60/video1' },
      { id: '60-2', title: 'Day 60 - Video 2', link: 'https://example.com/day60/video2' },
      { id: '60-3', title: 'Day 60 - Video 3', link: 'https://example.com/day60/video3' },
      { id: '60-4', title: 'Day 60 - Video 4', link: 'https://example.com/day60/video4' },
      { id: '60-5', title: 'Day 60 - Video 5', link: 'https://example.com/day60/video5' },
      { id: '60-6', title: 'Day 60 - Video 6', link: 'https://example.com/day60/video6' },
      { id: '60-7', title: 'Day 60 - Video 7', link: 'https://example.com/day60/video7' },
      { id: '60-8', title: 'Day 60 - Video 8', link: 'https://example.com/day60/video8' },
      { id: '60-9', title: 'Day 60 - Video 9', link: 'https://example.com/day60/video9' },
      { id: '60-10', title: 'Day 60 - Video 10', link: 'https://example.com/day60/video10' },
      { id: '60-11', title: 'Day 60 - Video 11', link: 'https://example.com/day60/video11' },
      { id: '60-12', title: 'Day 60 - Video 12', link: 'https://example.com/day60/video12' },
      { id: '60-13', title: 'Day 60 - Video 13', link: 'https://example.com/day60/video13' },
      { id: '60-14', title: 'Day 60 - Video 14', link: 'https://example.com/day60/video14' },
      { id: '60-15', title: 'Day 60 - Video 15', link: 'https://example.com/day60/video15' },
      { id: '60-16', title: 'Day 60 - Video 16', link: 'https://example.com/day60/video16' },
      { id: '60-17', title: 'Day 60 - Video 17', link: 'https://example.com/day60/video17' },
      { id: '60-18', title: 'Day 60 - Video 18', link: 'https://example.com/day60/video18' },
      { id: '60-19', title: 'Day 60 - Video 19', link: 'https://example.com/day60/video19' },
      { id: '60-20', title: 'Day 60 - Video 20', link: 'https://example.com/day60/video20' }

    ],
    resources: [
      { id: '60-pdf-1', type: 'PDF', title: 'Day 60 - PDF 1', link: 'https://example.com/day60/resource1' },
      { id: '60-pdf-2', type: 'PDF', title: 'Day 60 - PDF 2', link: 'https://example.com/day60/resource2' },
      { id: '60-pdf-3', type: 'PDF', title: 'Day 60 - PDF 3', link: 'https://example.com/day60/resource3' }

    ],
  },
  {
    id: 61,
    dayNumber: 61,
    title: 'Day 61 Learning Module',
    videos: [
      { id: '61-1', title: 'Day 61 - Video 1', link: 'https://example.com/day61/video1' },
      { id: '61-2', title: 'Day 61 - Video 2', link: 'https://example.com/day61/video2' },
      { id: '61-3', title: 'Day 61 - Video 3', link: 'https://example.com/day61/video3' },
      { id: '61-4', title: 'Day 61 - Video 4', link: 'https://example.com/day61/video4' },
      { id: '61-5', title: 'Day 61 - Video 5', link: 'https://example.com/day61/video5' },
      { id: '61-6', title: 'Day 61 - Video 6', link: 'https://example.com/day61/video6' },
      { id: '61-7', title: 'Day 61 - Video 7', link: 'https://example.com/day61/video7' },
      { id: '61-8', title: 'Day 61 - Video 8', link: 'https://example.com/day61/video8' },
      { id: '61-9', title: 'Day 61 - Video 9', link: 'https://example.com/day61/video9' },
      { id: '61-10', title: 'Day 61 - Video 10', link: 'https://example.com/day61/video10' },
      { id: '61-11', title: 'Day 61 - Video 11', link: 'https://example.com/day61/video11' },
      { id: '61-12', title: 'Day 61 - Video 12', link: 'https://example.com/day61/video12' },
      { id: '61-13', title: 'Day 61 - Video 13', link: 'https://example.com/day61/video13' },
      { id: '61-14', title: 'Day 61 - Video 14', link: 'https://example.com/day61/video14' },
      { id: '61-15', title: 'Day 61 - Video 15', link: 'https://example.com/day61/video15' },
      { id: '61-16', title: 'Day 61 - Video 16', link: 'https://example.com/day61/video16' },
      { id: '61-17', title: 'Day 61 - Video 17', link: 'https://example.com/day61/video17' },
      { id: '61-18', title: 'Day 61 - Video 18', link: 'https://example.com/day61/video18' },
      { id: '61-19', title: 'Day 61 - Video 19', link: 'https://example.com/day61/video19' },
      { id: '61-20', title: 'Day 61 - Video 20', link: 'https://example.com/day61/video20' }

    ],
    resources: [
      { id: '61-pdf-1', type: 'PDF', title: 'Day 61 - PDF 1', link: 'https://example.com/day61/resource1' },
      { id: '61-pdf-2', type: 'PDF', title: 'Day 61 - PDF 2', link: 'https://example.com/day61/resource2' },
      { id: '61-pdf-3', type: 'PDF', title: 'Day 61 - PDF 3', link: 'https://example.com/day61/resource3' }

    ],
  },
  {
    id: 62,
    dayNumber: 62,
    title: 'Day 62 Learning Module',
    videos: [
      { id: '62-1', title: 'Day 62 - Video 1', link: 'https://example.com/day62/video1' },
      { id: '62-2', title: 'Day 62 - Video 2', link: 'https://example.com/day62/video2' },
      { id: '62-3', title: 'Day 62 - Video 3', link: 'https://example.com/day62/video3' },
      { id: '62-4', title: 'Day 62 - Video 4', link: 'https://example.com/day62/video4' },
      { id: '62-5', title: 'Day 62 - Video 5', link: 'https://example.com/day62/video5' },
      { id: '62-6', title: 'Day 62 - Video 6', link: 'https://example.com/day62/video6' },
      { id: '62-7', title: 'Day 62 - Video 7', link: 'https://example.com/day62/video7' },
      { id: '62-8', title: 'Day 62 - Video 8', link: 'https://example.com/day62/video8' },
      { id: '62-9', title: 'Day 62 - Video 9', link: 'https://example.com/day62/video9' },
      { id: '62-10', title: 'Day 62 - Video 10', link: 'https://example.com/day62/video10' },
      { id: '62-11', title: 'Day 62 - Video 11', link: 'https://example.com/day62/video11' },
      { id: '62-12', title: 'Day 62 - Video 12', link: 'https://example.com/day62/video12' },
      { id: '62-13', title: 'Day 62 - Video 13', link: 'https://example.com/day62/video13' },
      { id: '62-14', title: 'Day 62 - Video 14', link: 'https://example.com/day62/video14' },
      { id: '62-15', title: 'Day 62 - Video 15', link: 'https://example.com/day62/video15' },
      { id: '62-16', title: 'Day 62 - Video 16', link: 'https://example.com/day62/video16' },
      { id: '62-17', title: 'Day 62 - Video 17', link: 'https://example.com/day62/video17' },
      { id: '62-18', title: 'Day 62 - Video 18', link: 'https://example.com/day62/video18' },
      { id: '62-19', title: 'Day 62 - Video 19', link: 'https://example.com/day62/video19' },
      { id: '62-20', title: 'Day 62 - Video 20', link: 'https://example.com/day62/video20' }

    ],
    resources: [
      { id: '62-pdf-1', type: 'PDF', title: 'Day 62 - PDF 1', link: 'https://example.com/day62/resource1' },
      { id: '62-pdf-2', type: 'PDF', title: 'Day 62 - PDF 2', link: 'https://example.com/day62/resource2' },
      { id: '62-pdf-3', type: 'PDF', title: 'Day 62 - PDF 3', link: 'https://example.com/day62/resource3' }

    ],
  },
  {
    id: 63,
    dayNumber: 63,
    title: 'Day 63 Learning Module',
    videos: [
      { id: '63-1', title: 'Day 63 - Video 1', link: 'https://example.com/day63/video1' },
      { id: '63-2', title: 'Day 63 - Video 2', link: 'https://example.com/day63/video2' },
      { id: '63-3', title: 'Day 63 - Video 3', link: 'https://example.com/day63/video3' },
      { id: '63-4', title: 'Day 63 - Video 4', link: 'https://example.com/day63/video4' },
      { id: '63-5', title: 'Day 63 - Video 5', link: 'https://example.com/day63/video5' },
      { id: '63-6', title: 'Day 63 - Video 6', link: 'https://example.com/day63/video6' },
      { id: '63-7', title: 'Day 63 - Video 7', link: 'https://example.com/day63/video7' },
      { id: '63-8', title: 'Day 63 - Video 8', link: 'https://example.com/day63/video8' },
      { id: '63-9', title: 'Day 63 - Video 9', link: 'https://example.com/day63/video9' },
      { id: '63-10', title: 'Day 63 - Video 10', link: 'https://example.com/day63/video10' },
      { id: '63-11', title: 'Day 63 - Video 11', link: 'https://example.com/day63/video11' },
      { id: '63-12', title: 'Day 63 - Video 12', link: 'https://example.com/day63/video12' },
      { id: '63-13', title: 'Day 63 - Video 13', link: 'https://example.com/day63/video13' },
      { id: '63-14', title: 'Day 63 - Video 14', link: 'https://example.com/day63/video14' },
      { id: '63-15', title: 'Day 63 - Video 15', link: 'https://example.com/day63/video15' },
      { id: '63-16', title: 'Day 63 - Video 16', link: 'https://example.com/day63/video16' },
      { id: '63-17', title: 'Day 63 - Video 17', link: 'https://example.com/day63/video17' },
      { id: '63-18', title: 'Day 63 - Video 18', link: 'https://example.com/day63/video18' },
      { id: '63-19', title: 'Day 63 - Video 19', link: 'https://example.com/day63/video19' },
      { id: '63-20', title: 'Day 63 - Video 20', link: 'https://example.com/day63/video20' }

    ],
    resources: [
      { id: '63-pdf-1', type: 'PDF', title: 'Day 63 - PDF 1', link: 'https://example.com/day63/resource1' },
      { id: '63-pdf-2', type: 'PDF', title: 'Day 63 - PDF 2', link: 'https://example.com/day63/resource2' },
      { id: '63-pdf-3', type: 'PDF', title: 'Day 63 - PDF 3', link: 'https://example.com/day63/resource3' }

    ],
  },
  {
    id: 64,
    dayNumber: 64,
    title: 'Day 64 Learning Module',
    videos: [
      { id: '64-1', title: 'Day 64 - Video 1', link: 'https://example.com/day64/video1' },
      { id: '64-2', title: 'Day 64 - Video 2', link: 'https://example.com/day64/video2' },
      { id: '64-3', title: 'Day 64 - Video 3', link: 'https://example.com/day64/video3' },
      { id: '64-4', title: 'Day 64 - Video 4', link: 'https://example.com/day64/video4' },
      { id: '64-5', title: 'Day 64 - Video 5', link: 'https://example.com/day64/video5' },
      { id: '64-6', title: 'Day 64 - Video 6', link: 'https://example.com/day64/video6' },
      { id: '64-7', title: 'Day 64 - Video 7', link: 'https://example.com/day64/video7' },
      { id: '64-8', title: 'Day 64 - Video 8', link: 'https://example.com/day64/video8' },
      { id: '64-9', title: 'Day 64 - Video 9', link: 'https://example.com/day64/video9' },
      { id: '64-10', title: 'Day 64 - Video 10', link: 'https://example.com/day64/video10' },
      { id: '64-11', title: 'Day 64 - Video 11', link: 'https://example.com/day64/video11' },
      { id: '64-12', title: 'Day 64 - Video 12', link: 'https://example.com/day64/video12' },
      { id: '64-13', title: 'Day 64 - Video 13', link: 'https://example.com/day64/video13' },
      { id: '64-14', title: 'Day 64 - Video 14', link: 'https://example.com/day64/video14' },
      { id: '64-15', title: 'Day 64 - Video 15', link: 'https://example.com/day64/video15' },
      { id: '64-16', title: 'Day 64 - Video 16', link: 'https://example.com/day64/video16' },
      { id: '64-17', title: 'Day 64 - Video 17', link: 'https://example.com/day64/video17' },
      { id: '64-18', title: 'Day 64 - Video 18', link: 'https://example.com/day64/video18' },
      { id: '64-19', title: 'Day 64 - Video 19', link: 'https://example.com/day64/video19' },
      { id: '64-20', title: 'Day 64 - Video 20', link: 'https://example.com/day64/video20' }

    ],
    resources: [
      { id: '64-pdf-1', type: 'PDF', title: 'Day 64 - PDF 1', link: 'https://example.com/day64/resource1' },
      { id: '64-pdf-2', type: 'PDF', title: 'Day 64 - PDF 2', link: 'https://example.com/day64/resource2' },
      { id: '64-pdf-3', type: 'PDF', title: 'Day 64 - PDF 3', link: 'https://example.com/day64/resource3' }

    ],
  },
  {
    id: 65,
    dayNumber: 65,
    title: 'Day 65 Learning Module',
    videos: [
      { id: '65-1', title: 'Day 65 - Video 1', link: 'https://example.com/day65/video1' },
      { id: '65-2', title: 'Day 65 - Video 2', link: 'https://example.com/day65/video2' },
      { id: '65-3', title: 'Day 65 - Video 3', link: 'https://example.com/day65/video3' },
      { id: '65-4', title: 'Day 65 - Video 4', link: 'https://example.com/day65/video4' },
      { id: '65-5', title: 'Day 65 - Video 5', link: 'https://example.com/day65/video5' },
      { id: '65-6', title: 'Day 65 - Video 6', link: 'https://example.com/day65/video6' },
      { id: '65-7', title: 'Day 65 - Video 7', link: 'https://example.com/day65/video7' },
      { id: '65-8', title: 'Day 65 - Video 8', link: 'https://example.com/day65/video8' },
      { id: '65-9', title: 'Day 65 - Video 9', link: 'https://example.com/day65/video9' },
      { id: '65-10', title: 'Day 65 - Video 10', link: 'https://example.com/day65/video10' },
      { id: '65-11', title: 'Day 65 - Video 11', link: 'https://example.com/day65/video11' },
      { id: '65-12', title: 'Day 65 - Video 12', link: 'https://example.com/day65/video12' },
      { id: '65-13', title: 'Day 65 - Video 13', link: 'https://example.com/day65/video13' },
      { id: '65-14', title: 'Day 65 - Video 14', link: 'https://example.com/day65/video14' },
      { id: '65-15', title: 'Day 65 - Video 15', link: 'https://example.com/day65/video15' },
      { id: '65-16', title: 'Day 65 - Video 16', link: 'https://example.com/day65/video16' },
      { id: '65-17', title: 'Day 65 - Video 17', link: 'https://example.com/day65/video17' },
      { id: '65-18', title: 'Day 65 - Video 18', link: 'https://example.com/day65/video18' },
      { id: '65-19', title: 'Day 65 - Video 19', link: 'https://example.com/day65/video19' },
      { id: '65-20', title: 'Day 65 - Video 20', link: 'https://example.com/day65/video20' }

    ],
    resources: [
      { id: '65-pdf-1', type: 'PDF', title: 'Day 65 - PDF 1', link: 'https://example.com/day65/resource1' },
      { id: '65-pdf-2', type: 'PDF', title: 'Day 65 - PDF 2', link: 'https://example.com/day65/resource2' },
      { id: '65-pdf-3', type: 'PDF', title: 'Day 65 - PDF 3', link: 'https://example.com/day65/resource3' }

    ],
  },
  {
    id: 66,
    dayNumber: 66,
    title: 'Day 66 Learning Module',
    videos: [
      { id: '66-1', title: 'Day 66 - Video 1', link: 'https://example.com/day66/video1' },
      { id: '66-2', title: 'Day 66 - Video 2', link: 'https://example.com/day66/video2' },
      { id: '66-3', title: 'Day 66 - Video 3', link: 'https://example.com/day66/video3' },
      { id: '66-4', title: 'Day 66 - Video 4', link: 'https://example.com/day66/video4' },
      { id: '66-5', title: 'Day 66 - Video 5', link: 'https://example.com/day66/video5' },
      { id: '66-6', title: 'Day 66 - Video 6', link: 'https://example.com/day66/video6' },
      { id: '66-7', title: 'Day 66 - Video 7', link: 'https://example.com/day66/video7' },
      { id: '66-8', title: 'Day 66 - Video 8', link: 'https://example.com/day66/video8' },
      { id: '66-9', title: 'Day 66 - Video 9', link: 'https://example.com/day66/video9' },
      { id: '66-10', title: 'Day 66 - Video 10', link: 'https://example.com/day66/video10' },
      { id: '66-11', title: 'Day 66 - Video 11', link: 'https://example.com/day66/video11' },
      { id: '66-12', title: 'Day 66 - Video 12', link: 'https://example.com/day66/video12' },
      { id: '66-13', title: 'Day 66 - Video 13', link: 'https://example.com/day66/video13' },
      { id: '66-14', title: 'Day 66 - Video 14', link: 'https://example.com/day66/video14' },
      { id: '66-15', title: 'Day 66 - Video 15', link: 'https://example.com/day66/video15' },
      { id: '66-16', title: 'Day 66 - Video 16', link: 'https://example.com/day66/video16' },
      { id: '66-17', title: 'Day 66 - Video 17', link: 'https://example.com/day66/video17' },
      { id: '66-18', title: 'Day 66 - Video 18', link: 'https://example.com/day66/video18' },
      { id: '66-19', title: 'Day 66 - Video 19', link: 'https://example.com/day66/video19' },
      { id: '66-20', title: 'Day 66 - Video 20', link: 'https://example.com/day66/video20' }

    ],
    resources: [
      { id: '66-pdf-1', type: 'PDF', title: 'Day 66 - PDF 1', link: 'https://example.com/day66/resource1' },
      { id: '66-pdf-2', type: 'PDF', title: 'Day 66 - PDF 2', link: 'https://example.com/day66/resource2' },
      { id: '66-pdf-3', type: 'PDF', title: 'Day 66 - PDF 3', link: 'https://example.com/day66/resource3' }

    ],
  }
];

export { daysData };
