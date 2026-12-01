TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 1500,
       "class": "ImageResourceLevel",
       "width": 3000,
       "url": "media/panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_hq.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "id": "overlay_220C97B4_2F66_6F41_41C0_964F54F6708E",
      "rollOverDisplay": false,
      "useHandCursor": true,
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 20,
           "class": "ImageResourceLevel",
           "width": 18,
           "url": "media/panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "yaw": -35.37,
        "hfov": 4.01,
        "pitch": -23.54
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "yaw": -35.37,
        "hfov": 4.01,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 41,
           "class": "ImageResourceLevel",
           "width": 36,
           "url": "media/panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -23.54
       }
      ]
     }
    ]
   }
  ],
  "hfovMax": 120,
  "id": "panorama_23448A7E_2F66_61C1_41C4_24F95B086C63",
  "pitch": 0,
  "label": "001",
  "hfovMin": 60,
  "hfov": 360,
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_t.jpg"
 },
 {
  "class": "PanoramaPlayer",
  "displayPlaybackBar": true,
  "id": "MainViewerPanoramaPlayer",
  "viewerArea": "this.MainViewer",
  "mouseControlMode": "drag_acceleration",
  "preloadEnabled": false,
  "gyroscopeVerticalDraggingEnabled": true,
  "touchControlMode": "drag_rotation"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 1500,
       "class": "ImageResourceLevel",
       "width": 3000,
       "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_hq.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.startPanoramaWithCamera(this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11, this.camera_3E811B9D_2F63_E77D_41C1_30C25AE93700); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "id": "overlay_211033D8_2F65_A6C1_419D_1BCFA62D0784",
      "rollOverDisplay": false,
      "useHandCursor": true,
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 22,
           "class": "ImageResourceLevel",
           "width": 21,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "yaw": 9.22,
        "hfov": 4.39,
        "pitch": -31.08
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "yaw": 9.22,
        "hfov": 4.39,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 45,
           "class": "ImageResourceLevel",
           "width": 42,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -31.08
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.startPanoramaWithCamera(this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D, this.camera_3E857B98_2F63_E743_41C4_6E30E4C2623C); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "id": "overlay_21E8A747_2F62_EFCF_4172_3BA4DB3E2D64",
      "rollOverDisplay": false,
      "useHandCursor": true,
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 22,
           "class": "ImageResourceLevel",
           "width": 23,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "yaw": 76.3,
        "hfov": 4.98,
        "pitch": -27.81
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "yaw": 76.3,
        "hfov": 4.98,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 45,
           "class": "ImageResourceLevel",
           "width": 46,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -27.81
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.startPanoramaWithCamera(this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840, this.camera_3E9CFBA2_2F63_E747_41C5_0D266A69F2DC); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "id": "overlay_21C8B492_2F63_A146_4182_D0EFF488D83A",
      "rollOverDisplay": false,
      "useHandCursor": true,
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 21,
           "class": "ImageResourceLevel",
           "width": 22,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_2_0_0_map.gif"
          }
         ]
        },
        "yaw": -96.42,
        "hfov": 4.82,
        "pitch": -26.43
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "yaw": -96.42,
        "hfov": 4.82,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 43,
           "class": "ImageResourceLevel",
           "width": 44,
           "url": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_0_HS_2_0.png"
          }
         ]
        },
        "pitch": -26.43
       }
      ]
     }
    ]
   }
  ],
  "hfovMax": 120,
  "id": "panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E",
  "pitch": 0,
  "label": "002",
  "hfovMin": 60,
  "adjacentPanoramas": [
   {
    "class": "AdjacentPanorama",
    "panorama": {
     "class": "Panorama",
     "frames": [
      {
       "thumbnailUrl": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_t.jpg",
       "class": "SphericPanoramaFrame",
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 1500,
          "class": "ImageResourceLevel",
          "width": 3000,
          "url": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_hq.jpeg"
         }
        ]
       },
       "overlays": [
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E, this.camera_3CFA5B0F_2F63_E75C_41BC_6C2F87CD4502); this.mainPlayList.set('selectedIndex', 1)"
          }
         ],
         "id": "overlay_3F70510C_2F6E_6342_41B4_4619BAD4CCA0",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 27,
              "class": "ImageResourceLevel",
              "width": 26,
              "url": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "yaw": -103.2,
           "hfov": 5.7,
           "pitch": -26.81
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -103.2,
           "hfov": 5.7,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 54,
              "class": "ImageResourceLevel",
              "width": 53,
              "url": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_0_HS_0_0.png"
             }
            ]
           },
           "pitch": -26.81
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_24003050_2F66_A1C1_4194_12E16FA687D2, this.camera_3CF4BB1A_2F63_E744_41C5_A092011D9BA4); this.mainPlayList.set('selectedIndex', 4)"
          }
         ],
         "id": "overlay_3E221F88_2F6E_DF43_41AE_2190FD7D87EA",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 26,
              "class": "ImageResourceLevel",
              "width": 25,
              "url": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_0_HS_1_0_0_map.gif"
             }
            ]
           },
           "yaw": 9.22,
           "hfov": 5.76,
           "pitch": -20.15
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": 9.22,
           "hfov": 5.76,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 52,
              "class": "ImageResourceLevel",
              "width": 51,
              "url": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_0_HS_1_0.png"
             }
            ]
           },
           "pitch": -20.15
          }
         ]
        }
       ]
      }
     ],
     "hfovMax": 120,
     "id": "panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D",
     "pitch": 0,
     "label": "004",
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E",
       "yaw": -103.2,
       "backwardYaw": 76.3,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_24003050_2F66_A1C1_4194_12E16FA687D2_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_24003050_2F66_A1C1_4194_12E16FA687D2_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D, this.camera_3D60ABB7_2F63_E74D_41C1_7F997698A414); this.mainPlayList.set('selectedIndex', 3)"
             }
            ],
            "id": "overlay_3F19D4AC_2F6D_A143_41AD_8D4D72B6F269",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 25,
                 "class": "ImageResourceLevel",
                 "width": 27,
                 "url": "media/panorama_24003050_2F66_A1C1_4194_12E16FA687D2_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": -149.05,
              "hfov": 6.33,
              "pitch": -17.51
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": -149.05,
              "hfov": 6.33,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 50,
                 "class": "ImageResourceLevel",
                 "width": 55,
                 "url": "media/panorama_24003050_2F66_A1C1_4194_12E16FA687D2_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -17.51
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_24003050_2F66_A1C1_4194_12E16FA687D2",
        "pitch": 0,
        "label": "005",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D",
          "yaw": -149.05,
          "backwardYaw": 9.22,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_24003050_2F66_A1C1_4194_12E16FA687D2_t.jpg"
       },
       "yaw": 9.22,
       "backwardYaw": -149.05,
       "distance": 1
      }
     ],
     "hfov": 360,
     "partial": false,
     "vfov": 180,
     "thumbnailUrl": "media/panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_t.jpg"
    },
    "yaw": 76.3,
    "backwardYaw": -103.2,
    "distance": 1
   },
   {
    "class": "AdjacentPanorama",
    "panorama": {
     "class": "Panorama",
     "frames": [
      {
       "thumbnailUrl": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_t.jpg",
       "class": "SphericPanoramaFrame",
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 1500,
          "class": "ImageResourceLevel",
          "width": 3000,
          "url": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_hq.jpeg"
         }
        ]
       },
       "overlays": [
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E, this.camera_3E912BAC_2F63_E743_41C6_A679E12298A8); this.mainPlayList.set('selectedIndex', 1)"
          }
         ],
         "id": "overlay_3FF37ECD_2F6D_BED9_41C1_31452F8927BF",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 26,
              "class": "ImageResourceLevel",
              "width": 28,
              "url": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "yaw": -170.78,
           "hfov": 5.87,
           "pitch": -31.46
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -170.78,
           "hfov": 5.87,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 52,
              "class": "ImageResourceLevel",
              "width": 57,
              "url": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_0_HS_0_0.png"
             }
            ]
           },
           "pitch": -31.46
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65, this.camera_3D698BB1_2F63_E745_41B9_0E5DE0482BF4); this.mainPlayList.set('selectedIndex', 6)"
          }
         ],
         "id": "overlay_3FE09044_2F62_E1C2_416C_A8109182F415",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 22,
              "class": "ImageResourceLevel",
              "width": 24,
              "url": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_0_HS_1_0_0_map.gif"
             }
            ]
           },
           "yaw": -125.31,
           "hfov": 4.71,
           "pitch": -36.86
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -125.31,
           "hfov": 4.71,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 45,
              "class": "ImageResourceLevel",
              "width": 49,
              "url": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_0_HS_1_0.png"
             }
            ]
           },
           "pitch": -36.86
          }
         ]
        }
       ]
      }
     ],
     "hfovMax": 120,
     "id": "panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11",
     "pitch": 0,
     "label": "006",
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E",
       "yaw": -170.78,
       "backwardYaw": 9.22,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11, this.camera_3E976BA7_2F63_E74D_41C3_42111DC2A230); this.mainPlayList.set('selectedIndex', 5)"
             }
            ],
            "id": "overlay_3F93B44B_2F63_A1C5_41C2_2C60545BF8E5",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 29,
                 "class": "ImageResourceLevel",
                 "width": 30,
                 "url": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": 102.05,
              "hfov": 6.1,
              "pitch": -34.35
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 102.05,
              "hfov": 6.1,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 58,
                 "class": "ImageResourceLevel",
                 "width": 61,
                 "url": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -34.35
             }
            ]
           },
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.mainPlayList.set('selectedIndex', 1)"
             }
            ],
            "id": "overlay_3D13EFAB_2F62_7F45_419F_06049548842D",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 25,
                 "class": "ImageResourceLevel",
                 "width": 26,
                 "url": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_0_HS_1_0_0_map.gif"
                }
               ]
              },
              "yaw": 142.49,
              "hfov": 5.5,
              "pitch": -30.58
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 142.49,
              "hfov": 5.5,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 50,
                 "class": "ImageResourceLevel",
                 "width": 53,
                 "url": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_0_HS_1_0.png"
                }
               ]
              },
              "pitch": -30.58
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65",
        "pitch": 0,
        "label": "007",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11",
          "yaw": 102.05,
          "backwardYaw": -125.31,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_t.jpg"
       },
       "yaw": -125.31,
       "backwardYaw": 102.05,
       "distance": 1
      }
     ],
     "hfov": 360,
     "partial": false,
     "vfov": 180,
     "thumbnailUrl": "media/panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_t.jpg"
    },
    "yaw": 9.22,
    "backwardYaw": -170.78,
    "distance": 1
   },
   {
    "class": "AdjacentPanorama",
    "panorama": {
     "class": "Panorama",
     "frames": [
      {
       "thumbnailUrl": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_t.jpg",
       "class": "SphericPanoramaFrame",
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 1500,
          "class": "ImageResourceLevel",
          "width": 3000,
          "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_hq.jpeg"
         }
        ]
       },
       "overlays": [
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C, this.camera_3C9F2B53_2F63_E7C4_41AD_3ABC606F1420); this.mainPlayList.set('selectedIndex', 7)"
          }
         ],
         "id": "overlay_2078F136_2F62_634E_4120_CB8EFB010F80",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 22,
              "class": "ImageResourceLevel",
              "width": 25,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "yaw": 144.63,
           "hfov": 5.69,
           "pitch": -21.78
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": 144.63,
           "hfov": 5.69,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 45,
              "class": "ImageResourceLevel",
              "width": 51,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_0_0.png"
             }
            ]
           },
           "pitch": -21.78
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_2403779F_2F66_AF7F_418B_93C4196ED16A, this.camera_3CBC1B43_2F63_E7C4_415D_1DCFCEF3F66A); this.mainPlayList.set('selectedIndex', 9)"
          }
         ],
         "id": "overlay_2031CAAD_2F62_6142_41B2_0571CFDC4601",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 27,
              "class": "ImageResourceLevel",
              "width": 22,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_1_0_0_map.gif"
             }
            ]
           },
           "yaw": -38.64,
           "hfov": 5.11,
           "pitch": -18.02
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -38.64,
           "hfov": 5.11,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 54,
              "class": "ImageResourceLevel",
              "width": 44,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_1_0.png"
             }
            ]
           },
           "pitch": -18.02
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_2400D635_2F66_A143_41C3_5A546C586FC6, this.camera_3C8F9B49_2F63_E7C4_41AC_087F59A90923); this.mainPlayList.set('selectedIndex', 8)"
          }
         ],
         "id": "overlay_203B2E92_2F6D_A141_41A2_1ACB945FA564",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 24,
              "class": "ImageResourceLevel",
              "width": 23,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_2_0_0_map.gif"
             }
            ]
           },
           "yaw": -69.66,
           "hfov": 5.46,
           "pitch": -14.12
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -69.66,
           "hfov": 5.46,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 48,
              "class": "ImageResourceLevel",
              "width": 46,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_2_0.png"
             }
            ]
           },
           "pitch": -14.12
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6, this.camera_3CD80B34_2F63_E74C_41A3_A2AFD3D0EEB0); this.mainPlayList.set('selectedIndex', 10)"
          }
         ],
         "id": "overlay_3F02F14B_2F6E_E3C6_41B1_024B9532ABB7",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 20,
              "class": "ImageResourceLevel",
              "width": 20,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_3_0_0_map.gif"
             }
            ]
           },
           "yaw": -97.17,
           "hfov": 4.79,
           "pitch": -10.98
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": -97.17,
           "hfov": 4.79,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 41,
              "class": "ImageResourceLevel",
              "width": 40,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_3_0.png"
             }
            ]
           },
           "pitch": -10.98
          }
         ]
        },
        {
         "class": "HotspotPanoramaOverlay",
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E, this.camera_3CAA3B39_2F63_E744_41B6_D973F2D5EAC6); this.mainPlayList.set('selectedIndex', 1)"
          }
         ],
         "id": "overlay_20AFCAC7_2F6F_A6CE_41BE_EB36DC844F75",
         "rollOverDisplay": false,
         "useHandCursor": true,
         "enabledInCardboard": true,
         "data": {
          "label": "Image"
         },
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 22,
              "class": "ImageResourceLevel",
              "width": 24,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_4_0_0_map.gif"
             }
            ]
           },
           "yaw": 83.96,
           "hfov": 5.23,
           "pitch": -27.31
          }
         ],
         "items": [
          {
           "class": "HotspotPanoramaOverlayImage",
           "yaw": 83.96,
           "hfov": 5.23,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 45,
              "class": "ImageResourceLevel",
              "width": 49,
              "url": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_0_HS_4_0.png"
             }
            ]
           },
           "pitch": -27.31
          }
         ]
        }
       ]
      }
     ],
     "hfovMax": 120,
     "id": "panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
     "pitch": 0,
     "label": "003",
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840, this.camera_3D751BBC_2F63_E743_41C0_78B49B8880E3); this.mainPlayList.set('selectedIndex', 2)"
             }
            ],
            "id": "overlay_3EBF1012_2F66_A147_41B5_D17E8CAA3F82",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 22,
                 "class": "ImageResourceLevel",
                 "width": 20,
                 "url": "media/panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": 112.85,
              "hfov": 4.84,
              "pitch": -6.71
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 112.85,
              "hfov": 4.84,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 45,
                 "class": "ImageResourceLevel",
                 "width": 40,
                 "url": "media/panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -6.71
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6",
        "pitch": 0,
        "label": "011",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
          "yaw": 112.85,
          "backwardYaw": -97.17,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_t.jpg"
       },
       "yaw": -97.17,
       "backwardYaw": 112.85,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E",
       "yaw": 83.96,
       "backwardYaw": -96.42,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840, this.camera_3CCFBB24_2F63_E74C_41BE_44858DC85D12); this.mainPlayList.set('selectedIndex', 2)"
             }
            ],
            "id": "overlay_3EDF9D6F_2F65_A3DD_41C4_EF22D5B0AF89",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 21,
                 "class": "ImageResourceLevel",
                 "width": 21,
                 "url": "media/panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": 171.84,
              "hfov": 5.24,
              "pitch": -7.05
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 171.84,
              "hfov": 5.24,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 43,
                 "class": "ImageResourceLevel",
                 "width": 43,
                 "url": "media/panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -7.05
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_2403779F_2F66_AF7F_418B_93C4196ED16A",
        "pitch": 0,
        "label": "010",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
          "yaw": 171.84,
          "backwardYaw": -38.64,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_t.jpg"
       },
       "yaw": -38.64,
       "backwardYaw": 171.84,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_2400D635_2F66_A143_41C3_5A546C586FC6_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_2400D635_2F66_A143_41C3_5A546C586FC6_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840, this.camera_3CC43B2A_2F63_E744_4188_9F88B5CF6012); this.mainPlayList.set('selectedIndex', 2)"
             }
            ],
            "id": "overlay_3EFCED5C_2F65_A3C3_41A7_617C90178089",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 28,
                 "class": "ImageResourceLevel",
                 "width": 28,
                 "url": "media/panorama_2400D635_2F66_A143_41C3_5A546C586FC6_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": 147.27,
              "hfov": 6.76,
              "pitch": -11.11
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 147.27,
              "hfov": 6.76,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 56,
                 "class": "ImageResourceLevel",
                 "width": 57,
                 "url": "media/panorama_2400D635_2F66_A143_41C3_5A546C586FC6_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -11.11
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_2400D635_2F66_A143_41C3_5A546C586FC6",
        "pitch": 0,
        "label": "009",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
          "yaw": 147.27,
          "backwardYaw": -69.66,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_2400D635_2F66_A143_41C3_5A546C586FC6_t.jpg"
       },
       "yaw": -69.66,
       "backwardYaw": 147.27,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "class": "Panorama",
        "frames": [
         {
          "thumbnailUrl": "media/panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "class": "HotspotPanoramaOverlay",
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840, this.camera_3E897B92_2F63_E747_41B9_5A87219D3F4C); this.mainPlayList.set('selectedIndex', 2)"
             }
            ],
            "id": "overlay_3E155606_2F62_A14E_41B9_9917B49F235E",
            "rollOverDisplay": false,
            "useHandCursor": true,
            "enabledInCardboard": true,
            "data": {
             "label": "Image"
            },
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 30,
                 "class": "ImageResourceLevel",
                 "width": 28,
                 "url": "media/panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": 2.56,
              "hfov": 5.61,
              "pitch": -35.48
             }
            ],
            "items": [
             {
              "class": "HotspotPanoramaOverlayImage",
              "yaw": 2.56,
              "hfov": 5.61,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 60,
                 "class": "ImageResourceLevel",
                 "width": 57,
                 "url": "media/panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -35.48
             }
            ]
           }
          ]
         }
        ],
        "hfovMax": 120,
        "id": "panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C",
        "pitch": 0,
        "label": "008",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
          "yaw": 2.56,
          "backwardYaw": 144.63,
          "distance": 1
         }
        ],
        "hfov": 360,
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_t.jpg"
       },
       "yaw": 144.63,
       "backwardYaw": 2.56,
       "distance": 1
      }
     ],
     "hfov": 360,
     "partial": false,
     "vfov": 180,
     "thumbnailUrl": "media/panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_t.jpg"
    },
    "yaw": -96.42,
    "backwardYaw": 83.96,
    "distance": 1
   }
  ],
  "hfov": 360,
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_t.jpg"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
 {
  "class": "PanoramaCamera",
  "id": "panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D",
 {
  "class": "PanoramaCamera",
  "id": "panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_24003050_2F66_A1C1_4194_12E16FA687D2",
 {
  "class": "PanoramaCamera",
  "id": "panorama_24003050_2F66_A1C1_4194_12E16FA687D2_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11",
 {
  "class": "PanoramaCamera",
  "id": "panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65",
 {
  "class": "PanoramaCamera",
  "id": "panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C",
 {
  "class": "PanoramaCamera",
  "id": "panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2400D635_2F66_A143_41C3_5A546C586FC6",
 {
  "class": "PanoramaCamera",
  "id": "panorama_2400D635_2F66_A143_41C3_5A546C586FC6_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2403779F_2F66_AF7F_418B_93C4196ED16A",
 {
  "class": "PanoramaCamera",
  "id": "panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6",
 {
  "class": "PanoramaCamera",
  "id": "panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_23448A7E_2F66_61C1_41C4_24F95B086C63",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_23448A7E_2F66_61C1_41C4_24F95B086C63_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_23397BFD_2F66_66C3_41C1_2942C5F0F59E_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_24025D7C_2F66_63C1_41B4_A2A065E12840_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_24078EE5_2F66_5EC3_41BA_EC710F46BE7D_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_24003050_2F66_A1C1_4194_12E16FA687D2",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_24003050_2F66_A1C1_4194_12E16FA687D2_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_240231D6_2F66_A2C1_4171_6934B8ED7D11_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_2402234F_2F66_A7DF_41C2_09FCAF35CC65_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_240284BD_2F66_A143_41C6_A1950A2EAF6C_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_2400D635_2F66_A143_41C3_5A546C586FC6",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_2400D635_2F66_A143_41C3_5A546C586FC6_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_2403779F_2F66_AF7F_418B_93C4196ED16A",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_2403779F_2F66_AF7F_418B_93C4196ED16A_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6",
    "camera": "this.panorama_243A7907_2F66_A34F_41C4_98616A2C3DB6_camera",
    "end": "this.trigger('tourEnded')",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 0)"
   }
  ]
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CFA5B0F_2F63_E75C_41BC_6C2F87CD4502",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -103.7,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CF4BB1A_2F63_E744_41C5_A092011D9BA4",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 30.95,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CCFBB24_2F63_E74C_41BE_44858DC85D12",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 141.36,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CC43B2A_2F63_E744_4188_9F88B5CF6012",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 110.34,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CD80B34_2F63_E74C_41A3_A2AFD3D0EEB0",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -67.15,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CAA3B39_2F63_E744_41B6_D973F2D5EAC6",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 83.58,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3CBC1B43_2F63_E7C4_415D_1DCFCEF3F66A",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -8.16,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3C8F9B49_2F63_E7C4_41AC_087F59A90923",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -32.73,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3C9F2B53_2F63_E7C4_41AD_3ABC606F1420",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -177.44,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E897B92_2F63_E747_41B9_5A87219D3F4C",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -35.37,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E857B98_2F63_E743_41C4_6E30E4C2623C",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 76.8,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E811B9D_2F63_E77D_41C1_30C25AE93700",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 9.22,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E9CFBA2_2F63_E747_41C5_0D266A69F2DC",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -96.04,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E976BA7_2F63_E74D_41C3_42111DC2A230",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 54.69,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3E912BAC_2F63_E743_41C6_A679E12298A8",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -170.78,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3D698BB1_2F63_E745_41B9_0E5DE0482BF4",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -77.95,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3D60ABB7_2F63_E74D_41C1_7F997698A414",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -170.78,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_3D751BBC_2F63_E743_41C0_78B49B8880E3",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323,
     "yawSpeed": 7.96
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5,
     "yawSpeed": 7.96
    }
   ],
   "class": "PanoramaCameraSequence",
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 82.83,
   "pitch": 0
  }
 }
], "children": [
 {
  "class": "ViewerArea",
  "paddingRight": 0,
  "toolTipTextShadowBlurRadius": 3,
  "toolTipDisplayTime": 600,
  "toolTipFontWeight": "normal",
  "playbackBarHeadBorderSize": 0,
  "progressBorderColor": "#000000",
  "toolTipOpacity": 1,
  "toolTipPaddingLeft": 6,
  "playbackBarBottom": 5,
  "toolTipFontColor": "#606060",
  "progressBackgroundColorDirection": "vertical",
  "toolTipBorderSize": 1,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipShadowSpread": 0,
  "shadow": false,
  "toolTipPaddingTop": 4,
  "playbackBarBorderRadius": 0,
  "borderRadius": 0,
  "playbackBarHeadBorderColor": "#000000",
  "minHeight": 50,
  "toolTipTextShadowOpacity": 0,
  "toolTipBackgroundColor": "#F6F6F6",
  "playbackBarHeadBorderRadius": 0,
  "toolTipShadowOpacity": 1,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowHorizontalLength": 0,
  "progressBarBorderRadius": 0,
  "paddingBottom": 0,
  "playbackBarProgressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeadShadow": true,
  "toolTipShadowVerticalLength": 0,
  "progressBottom": 0,
  "transitionDuration": 500,
  "progressBorderRadius": 0,
  "toolTipFontSize": 12,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "transitionMode": "blending",
  "progressBarBackgroundColorDirection": "vertical",
  "toolTipShadowHorizontalLength": 0,
  "playbackBarProgressBorderRadius": 0,
  "toolTipShadowColor": "#333333",
  "width": "100%",
  "paddingTop": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "progressBorderSize": 0,
  "progressBarBorderSize": 0,
  "playbackBarLeft": 0,
  "progressOpacity": 1,
  "playbackBarHeadHeight": 15,
  "height": "100%",
  "playbackBarRight": 0,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "toolTipTextShadowColor": "#000000",
  "progressRight": 0,
  "progressBarBorderColor": "#000000",
  "playbackBarBackgroundColorDirection": "vertical",
  "playbackBarHeadShadowColor": "#000000",
  "toolTipShadowBlurRadius": 3,
  "playbackBarHeadWidth": 6,
  "minWidth": 100,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "toolTipBorderColor": "#767676",
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeight": 10,
  "playbackBarBackgroundOpacity": 1,
  "toolTipBorderRadius": 3,
  "playbackBarHeadOpacity": 1,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "playbackBarBorderSize": 0,
  "progressBarOpacity": 1,
  "id": "MainViewer",
  "progressLeft": 0,
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarProgressOpacity": 1,
  "paddingLeft": 0,
  "playbackBarOpacity": 1,
  "playbackBarBorderColor": "#FFFFFF",
  "toolTipFontFamily": "Arial",
  "toolTipPaddingBottom": 4,
  "toolTipPaddingRight": 6,
  "progressBackgroundOpacity": 1,
  "toolTipFontStyle": "normal",
  "borderSize": 0
 }
], 
 "class": "Player",
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "paddingTop": 0,
 "vrPolyfillScale": 0.5,
 "height": "100%",
 "layout": "absolute",
 "gap": 10,
 "scrollBarWidth": 10,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "shadow": false,
 "scrollBarMargin": 2,
 "minWidth": 20,
 "borderRadius": 0,
 "scripts": {
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "registerKey": function(key, value){  window[key] = value; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "unregisterKey": function(key){  delete window[key]; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "getKey": function(key){  return window[key]; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudios": function(caller, excludeAudios){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing' && (excludeAudios == undefined || excludeAudios.indexOf(a) == -1)) a.pause(); } },
  "existsKey": function(key){  return key in window; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "resumeGlobalAudios": function(caller, excludeAudios){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(excludeAudios == undefined || excludeAudios.indexOf(a) == -1) audios[audio].play(); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; }
 },
 "minHeight": 20,
 "id": "rootPlayer",
 "paddingLeft": 0,
 "data": {
  "name": "Player2450"
 },
 "creationPolicy": "delayed",
 "paddingBottom": 0,
 "scrollBarOpacity": 0.5,
 "start": "this.mainPlayList.set('selectedIndex', 0)",
 "borderSize": 0,
 "contentOpaque": false,
 "overflow": "visible"
})