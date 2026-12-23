const intro=document.querySelector('.intro'), mover=document.querySelector('.mover'),video=document.querySelector('video'),button=document.querySelector('.control');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let playing=false, timer, run=0, frameRequest=null;
const projects=[{"title":"МОП ЖК","folder":"mop-zhk","cover":"assets/images/image-cb0c7702815a.webp","blocks":[{"type":"text","lines":["Интерьерная концепция входной зоны первого этажа жилого комплекса.","Февраль 2025 - Июнь 2025 (В работе)","Viz, Motion Design | 3DMax+Corona, Premiere Pro, Photoshop"]},{"type":"image","src":"assets/images/image-2b745b29a5e3.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-2b745b29a5e3-thumb.webp"},{"type":"image","src":"assets/images/image-6623f750f55f.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-6623f750f55f-thumb.webp"},{"type":"image","src":"assets/images/image-80df5ae86b8e.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-80df5ae86b8e-thumb.webp"},{"type":"image","src":"assets/images/image-7b6693101785.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-7b6693101785-thumb.webp"},{"type":"image","src":"assets/images/image-7344feaaa5c3.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-7344feaaa5c3-thumb.webp"},{"type":"image","src":"assets/images/image-ddbe05de1bfa.webp","alt":"","width":256,"height":229,"thumb":"assets/previews/image-ddbe05de1bfa-thumb.webp"},{"type":"image","src":"assets/images/image-dedbc372ebb8.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-dedbc372ebb8-thumb.webp"},{"type":"video","src":"assets/video/video-30591415274c.mp4"},{"type":"video","src":"assets/video/video-23c6469fdc66.mp4"}],"source":"","coverRatio":"900 / 675"},{"title":"Школа на 750 мест","folder":"school-750","cover":"assets/images/image-9c837eef074e.webp","blocks":[{"type":"text","lines":["Интерьерная концепция помещений детского сада","Август 2024 - Ноябрь 2024","Viz | 3DMax+Corona, Photoshop"]},{"type":"text","lines":["Что было сделано / результаты","1. Вместе с командой разработали интерьерную концепцию","2. Подобрала варианты слоганов"]},{"type":"image","src":"assets/images/image-f6859e3bc89c.webp","alt":"","width":1440,"height":1079,"thumb":"assets/previews/image-f6859e3bc89c-thumb.webp"},{"type":"image","src":"assets/images/image-b2fce9528560.webp","alt":"","width":1440,"height":1079,"thumb":"assets/previews/image-b2fce9528560-thumb.webp"},{"type":"image","src":"assets/images/image-6c1b15898ef8.webp","alt":"","width":1440,"height":1079,"thumb":"assets/previews/image-6c1b15898ef8-thumb.webp"},{"type":"image","src":"assets/images/image-9a1a0c2159ee.webp","alt":"","width":1440,"height":1079,"thumb":"assets/previews/image-9a1a0c2159ee-thumb.webp"},{"type":"image","src":"assets/images/image-3b0889e9ccc8.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-3b0889e9ccc8-thumb.webp"}],"source":"","coverRatio":"900 / 675"},{"title":"MASNA | Apartment in Prague","folder":"masna-apartment-in-prague","cover":"assets/images/image-1d3427092c62.webp","blocks":[{"type":"text","lines":["Type | Apartment for Airbnb","Design & concept | Irina Somova","Location | Prague","Year | 2025"]},{"type":"image","src":"assets/images/image-59f410666708.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1200,"height":900,"thumb":"assets/previews/image-59f410666708-thumb.webp"},{"type":"text","lines":["CONCEPT"]},{"type":"text","lines":["LIVING ROOM"]},{"type":"image","src":"assets/images/image-c2813576f021.webp","alt":"","width":1440,"height":831,"thumb":"assets/previews/image-c2813576f021-thumb.webp"},{"type":"text","lines":["BEDROOM 1"]},{"type":"image","src":"assets/images/image-a95924f18b52.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1015,"thumb":"assets/previews/image-a95924f18b52-thumb.webp"},{"type":"text","lines":["BEDROOM 2"]},{"type":"image","src":"assets/images/image-47a1dc3c2e03.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1018,"thumb":"assets/previews/image-47a1dc3c2e03-thumb.webp"},{"type":"text","lines":["REALIZATION"]},{"type":"text","lines":["LIVING ROOM"]},{"type":"image","src":"assets/images/image-c3b34eac7adb.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1080,"thumb":"assets/previews/image-c3b34eac7adb-thumb.webp"},{"type":"image","src":"assets/images/image-6c34c203a409.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-6c34c203a409-thumb.webp"},{"type":"image","src":"assets/images/image-9e366da6b6e4.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-9e366da6b6e4-thumb.webp"},{"type":"image","src":"assets/images/image-322596c939e8.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1080,"thumb":"assets/previews/image-322596c939e8-thumb.webp"},{"type":"text","lines":["BEDROOM 1"]},{"type":"image","src":"assets/images/image-1fefd1309365.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1080,"height":1440,"thumb":"assets/previews/image-1fefd1309365-thumb.webp"},{"type":"image","src":"assets/images/image-fa75ed9072ba.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-fa75ed9072ba-thumb.webp"},{"type":"image","src":"assets/images/image-b52bd2c662b3.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-b52bd2c662b3-thumb.webp"},{"type":"image","src":"assets/images/image-a7524046a0ac.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1080,"height":1440,"thumb":"assets/previews/image-a7524046a0ac-thumb.webp"},{"type":"image","src":"assets/images/image-4c53686e7896.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1080,"thumb":"assets/previews/image-4c53686e7896-thumb.webp"},{"type":"text","lines":["BEDROOM 2"]},{"type":"image","src":"assets/images/image-6b760b4c1be9.webp","alt":"interior designer bedroom apartment living room design prague airbnb collage","width":1440,"height":1080,"thumb":"assets/previews/image-6b760b4c1be9-thumb.webp"},{"type":"image","src":"assets/images/image-6ccff516683d.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-6ccff516683d-thumb.webp"},{"type":"image","src":"assets/images/image-a6775dbde2fd.webp","alt":"","width":1400,"height":1050,"thumb":"assets/previews/image-a6775dbde2fd-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCING!"]}],"coverRatio":"808 / 632"},{"title":"SEIFERTOVA | Apartment in Prague","folder":"seifertova-apartment-in-prague","cover":"assets/previews/image-2348c6f35d8d-cover.webp","blocks":[{"type":"image","src":"assets/images/image-240464425877.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":1193,"thumb":"assets/previews/image-240464425877-thumb.webp"},{"type":"image","src":"assets/images/image-7a293161fe92.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":548,"thumb":"assets/previews/image-7a293161fe92-thumb.webp"},{"type":"image","src":"assets/images/image-99c675197c57.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":864,"thumb":"assets/previews/image-99c675197c57-thumb.webp"},{"type":"image","src":"assets/images/image-51f6fc5ac137.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":851,"thumb":"assets/previews/image-51f6fc5ac137-thumb.webp"},{"type":"image","src":"assets/images/image-c863b4773942.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":867,"thumb":"assets/previews/image-c863b4773942-thumb.webp"},{"type":"image","src":"assets/images/image-efc2a5e2b316.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":799,"thumb":"assets/previews/image-efc2a5e2b316-thumb.webp"},{"type":"image","src":"assets/images/image-0b0330d4c2d0.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":270,"thumb":"assets/previews/image-0b0330d4c2d0-thumb.webp"},{"type":"image","src":"assets/images/image-f92c667c7d37.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":1073,"thumb":"assets/previews/image-f92c667c7d37-thumb.webp"},{"type":"image","src":"assets/images/image-4d15b91752a9.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":505,"thumb":"assets/previews/image-4d15b91752a9-thumb.webp"},{"type":"image","src":"assets/images/image-0f5578d03abf.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":1118,"thumb":"assets/previews/image-0f5578d03abf-thumb.webp"},{"type":"image","src":"assets/images/image-675513ea9635.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":505,"thumb":"assets/previews/image-675513ea9635-thumb.webp"},{"type":"image","src":"assets/images/image-1620f9fcd615.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":1118,"thumb":"assets/previews/image-1620f9fcd615-thumb.webp"},{"type":"image","src":"assets/images/image-c05b596947a2.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":1118,"thumb":"assets/previews/image-c05b596947a2-thumb.webp"},{"type":"image","src":"assets/images/image-fd3586b0c9c5.webp","alt":"interior design  apartment prague airbnb collage bedroom living room дизайн интерьера","width":1440,"height":505,"thumb":"assets/previews/image-fd3586b0c9c5-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"1646 / 1104"},{"title":"Aristocrat","folder":"aristocrat","cover":"assets/images/image-322bcf326672.webp","blocks":[{"type":"text","lines":["Type | Private apartment","Design & concept | LauraDesign","Visualization | Irina Somova","Location | Ufa","Total area | 89.5","Year | 2021"]},{"type":"text","lines":["LIVING ROOM"]},{"type":"image","src":"assets/images/image-59e01b94a760.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1169,"thumb":"assets/previews/image-59e01b94a760-thumb.webp"},{"type":"image","src":"assets/images/image-c28c3084ebda.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-c28c3084ebda-thumb.webp"},{"type":"image","src":"assets/images/image-8492a67d6b61.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-8492a67d6b61-thumb.webp"},{"type":"image","src":"assets/images/image-8a17feaf98f6.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-8a17feaf98f6-thumb.webp"},{"type":"image","src":"assets/images/image-ccdfa96e3d19.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-ccdfa96e3d19-thumb.webp"},{"type":"image","src":"assets/images/image-8c50ef30e5cf.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-8c50ef30e5cf-thumb.webp"},{"type":"image","src":"assets/images/image-3b53d98bf700.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-3b53d98bf700-thumb.webp"},{"type":"image","src":"assets/images/image-9d3e6cc87812.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-9d3e6cc87812-thumb.webp"},{"type":"image","src":"assets/images/image-22d161608cc7.webp","alt":"","width":1440,"height":1248,"thumb":"assets/previews/image-22d161608cc7-thumb.webp"},{"type":"text","lines":["BEDROOM"]},{"type":"image","src":"assets/images/image-20a72ca1927c.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-20a72ca1927c-thumb.webp"},{"type":"image","src":"assets/images/image-51d76b78d9d6.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-51d76b78d9d6-thumb.webp"},{"type":"image","src":"assets/images/image-023fad38357f.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-023fad38357f-thumb.webp"},{"type":"image","src":"assets/images/image-5b014fd261d9.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-5b014fd261d9-thumb.webp"},{"type":"image","src":"assets/images/image-5e970460e2d4.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-5e970460e2d4-thumb.webp"},{"type":"image","src":"assets/images/image-cc0c1ab61fbe.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-cc0c1ab61fbe-thumb.webp"},{"type":"text","lines":["TEEN'S ROOM"]},{"type":"image","src":"assets/images/image-df92f02119fe.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-df92f02119fe-thumb.webp"},{"type":"image","src":"assets/images/image-35c1d498e291.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-35c1d498e291-thumb.webp"},{"type":"image","src":"assets/images/image-d23160fe230e.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-d23160fe230e-thumb.webp"},{"type":"image","src":"assets/images/image-ca07288aea7c.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-ca07288aea7c-thumb.webp"},{"type":"image","src":"assets/images/image-cacb249772dc.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-cacb249772dc-thumb.webp"},{"type":"image","src":"assets/images/image-ad4d4d5e2990.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-ad4d4d5e2990-thumb.webp"},{"type":"image","src":"assets/images/image-9565f0e89158.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-9565f0e89158-thumb.webp"},{"type":"image","src":"assets/images/image-c7ed71f72146.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-c7ed71f72146-thumb.webp"},{"type":"text","lines":["BATHROOM"]},{"type":"image","src":"assets/images/image-5471d31d29bf.webp","alt":"","width":937,"height":1440,"thumb":"assets/previews/image-5471d31d29bf-thumb.webp"},{"type":"image","src":"assets/images/image-71ad7d46e148.webp","alt":"","width":1440,"height":1334,"thumb":"assets/previews/image-71ad7d46e148-thumb.webp"},{"type":"image","src":"assets/images/image-0aee4061d324.webp","alt":"","width":1249,"height":1115,"thumb":"assets/previews/image-0aee4061d324-thumb.webp"},{"type":"image","src":"assets/images/image-433c36a97b48.webp","alt":"","width":1440,"height":1218,"thumb":"assets/previews/image-433c36a97b48-thumb.webp"},{"type":"image","src":"assets/images/image-4fea4e6a1d6d.webp","alt":"","width":1035,"height":1440,"thumb":"assets/previews/image-4fea4e6a1d6d-thumb.webp"},{"type":"image","src":"assets/images/image-e7f59236eea6.webp","alt":"","width":1440,"height":1229,"thumb":"assets/previews/image-e7f59236eea6-thumb.webp"},{"type":"text","lines":["HALLWAY"]},{"type":"image","src":"assets/images/image-71831feb4862.webp","alt":"3D 3d modeling 3ds max architecture CGI corona interior design  photoshop Render visualization","width":1440,"height":1080,"thumb":"assets/previews/image-71831feb4862-thumb.webp"},{"type":"image","src":"assets/images/image-f31b16894db6.webp","alt":"","width":1440,"height":1395,"thumb":"assets/previews/image-f31b16894db6-thumb.webp"},{"type":"image","src":"assets/images/image-6b53a7167496.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-6b53a7167496-thumb.webp"},{"type":"image","src":"assets/images/image-2e2c76cf14c0.webp","alt":"","width":1440,"height":1257,"thumb":"assets/previews/image-2e2c76cf14c0-thumb.webp"},{"type":"image","src":"assets/images/image-c2d8f491963d.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-c2d8f491963d-thumb.webp"},{"type":"image","src":"assets/images/image-876a2001fec8.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-876a2001fec8-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"808 / 632"},{"title":"Sky 20","folder":"sky-20","cover":"assets/images/image-98d1b7171555.webp","blocks":[{"type":"text","lines":["Type | Private apartment","Design & concept | LauraDesign","Visualization | Irina Somova","Location | Moscow","Total area | 47.48 sq. m","Year | 2021"]},{"type":"text","lines":["LIVING ROOM"]},{"type":"image","src":"assets/images/image-3101b12bf2af.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-3101b12bf2af-thumb.webp"},{"type":"image","src":"assets/images/image-0603aa54e59f.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-0603aa54e59f-thumb.webp"},{"type":"image","src":"assets/images/image-dd832954a807.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-dd832954a807-thumb.webp"},{"type":"image","src":"assets/images/image-f02df668a4e9.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-f02df668a4e9-thumb.webp"},{"type":"image","src":"assets/images/image-d343dd063620.webp","alt":"","width":1440,"height":832,"thumb":"assets/previews/image-d343dd063620-thumb.webp"},{"type":"image","src":"assets/images/image-0890001cb2ee.webp","alt":"","width":1440,"height":942,"thumb":"assets/previews/image-0890001cb2ee-thumb.webp"},{"type":"text","lines":["BEDROOM"]},{"type":"image","src":"assets/images/image-06e8f0c3eba3.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-06e8f0c3eba3-thumb.webp"},{"type":"image","src":"assets/images/image-7c0c3569df72.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-7c0c3569df72-thumb.webp"},{"type":"image","src":"assets/images/image-8077f541c385.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-8077f541c385-thumb.webp"},{"type":"image","src":"assets/images/image-8a2386a6d329.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1080,"thumb":"assets/previews/image-8a2386a6d329-thumb.webp"},{"type":"image","src":"assets/images/image-579345f67c7c.webp","alt":"3ds max archviz corona interior design  modern photoshop Render visualization 3д cgı","width":1440,"height":1195,"thumb":"assets/previews/image-579345f67c7c-thumb.webp"},{"type":"image","src":"assets/images/image-e8d0ddbf724a.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-e8d0ddbf724a-thumb.webp"},{"type":"image","src":"assets/images/image-d30826627af6.webp","alt":"","width":1440,"height":1080,"thumb":"assets/previews/image-d30826627af6-thumb.webp"},{"type":"image","src":"assets/images/image-50cf54800b7b.webp","alt":"","width":1400,"height":850,"thumb":"assets/previews/image-50cf54800b7b-thumb.webp"},{"type":"text","lines":["BATHROOM"]},{"type":"image","src":"assets/images/image-37d8054bef12.webp","alt":"","width":1382,"height":1440,"thumb":"assets/previews/image-37d8054bef12-thumb.webp"},{"type":"image","src":"assets/images/image-1e3bfc6fe894.webp","alt":"","width":1227,"height":1440,"thumb":"assets/previews/image-1e3bfc6fe894-thumb.webp"},{"type":"image","src":"assets/images/image-649da35d0ad6.webp","alt":"","width":1180,"height":1440,"thumb":"assets/previews/image-649da35d0ad6-thumb.webp"},{"type":"image","src":"assets/images/image-6163f6fdcb85.webp","alt":"","width":1258,"height":1440,"thumb":"assets/previews/image-6163f6fdcb85-thumb.webp"},{"type":"text","lines":["COATROOM"]},{"type":"image","src":"assets/images/image-fa5a6c167694.webp","alt":"","width":1400,"height":1366,"thumb":"assets/previews/image-fa5a6c167694-thumb.webp"},{"type":"image","src":"assets/images/image-745891d82476.webp","alt":"","width":1400,"height":1369,"thumb":"assets/previews/image-745891d82476-thumb.webp"},{"type":"image","src":"assets/images/image-ae3593d6c559.webp","alt":"","width":784,"height":1435,"thumb":"assets/previews/image-ae3593d6c559-thumb.webp"},{"type":"image","src":"assets/images/image-a70e6e3d5e4b.webp","alt":"","width":782,"height":1435,"thumb":"assets/previews/image-a70e6e3d5e4b-thumb.webp"},{"type":"text","lines":["HALLWAY"]},{"type":"image","src":"assets/images/image-05e77549628e.webp","alt":"","width":1440,"height":910,"thumb":"assets/previews/image-05e77549628e-thumb.webp"},{"type":"image","src":"assets/images/image-713fc8db953c.webp","alt":"","width":1018,"height":1440,"thumb":"assets/previews/image-713fc8db953c-thumb.webp"},{"type":"image","src":"assets/images/image-7632a4d002e1.webp","alt":"","width":1440,"height":933,"thumb":"assets/previews/image-7632a4d002e1-thumb.webp"},{"type":"missing"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"808 / 632"},{"title":"Ječná 2","folder":"jecna-2","cover":"assets/images/image-f4ae75a8cff0.webp","blocks":[{"type":"text","lines":["Type | Apartment for Airbnb","Design & concept | Irina Somova","Location | Prague","Year | 2021"]},{"type":"image","src":"assets/images/image-91f834824477.webp","alt":"apartment design collage concept interior design  living room rental дизайн интерьера","width":1440,"height":960,"thumb":"assets/previews/image-91f834824477-thumb.webp"},{"type":"text","lines":["CONCEPT"]},{"type":"image","src":"assets/images/image-b708485adc04.webp","alt":"apartment design collage concept interior design  living room rental дизайн интерьера","width":1440,"height":584,"thumb":"assets/previews/image-b708485adc04-thumb.webp"},{"type":"text","lines":["REALIZATION"]},{"type":"image","src":"assets/images/image-233a9cdd9b96.webp","alt":"apartment design collage concept interior design  living room rental дизайн интерьера","width":1440,"height":960,"thumb":"assets/previews/image-233a9cdd9b96-thumb.webp"},{"type":"image","src":"assets/images/image-198eda339194.webp","alt":"","width":1400,"height":933,"thumb":"assets/previews/image-198eda339194-thumb.webp"},{"type":"image","src":"assets/images/image-4aa7da944b29.webp","alt":"","width":1400,"height":933,"thumb":"assets/previews/image-4aa7da944b29-thumb.webp"},{"type":"image","src":"assets/images/image-4438acc57d83.webp","alt":"","width":1400,"height":933,"thumb":"assets/previews/image-4438acc57d83-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"808 / 632"},{"title":"Ječná","folder":"jecna","cover":"assets/images/image-490963388248.webp","blocks":[{"type":"text","lines":["Type | Apartment for Airbnb","Design & concept | Irina Somova","Location | Prague","Year | 2021"]},{"type":"text","lines":["CONCEPT"]},{"type":"image","src":"assets/images/image-463d7f7c43c9.webp","alt":"apartment design artwork bedroom collage concept interior design  rental sketch дизайн интерьера","width":1440,"height":505,"thumb":"assets/previews/image-463d7f7c43c9-thumb.webp"},{"type":"text","lines":["REALIZATION"]},{"type":"image","src":"assets/images/image-31d46abe662c.webp","alt":"apartment design artwork bedroom collage concept interior design  rental sketch дизайн интерьера","width":1200,"height":800,"thumb":"assets/previews/image-31d46abe662c-thumb.webp"},{"type":"image","src":"assets/images/image-432f873c6565.webp","alt":"apartment design artwork bedroom collage concept interior design  rental sketch дизайн интерьера","width":1440,"height":960,"thumb":"assets/previews/image-432f873c6565-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"808 / 632"},{"title":"Opletalova","folder":"opletalova","cover":"assets/images/image-a0ebfb14ea9d.webp","blocks":[{"type":"text","lines":["Type | Apartment for Airbnb","Design & concept | Irina Somova","Location | Prague","Year | 2021"]},{"type":"image","src":"assets/images/image-979c07f99fa7.webp","alt":"apartment apartment design artwork collage concept interior design  rental sketch studio дизайн интерьера","width":1200,"height":800,"thumb":"assets/previews/image-979c07f99fa7-thumb.webp"},{"type":"text","lines":["CONCEPT"]},{"type":"image","src":"assets/images/image-65b86aa304c4.webp","alt":"apartment apartment design artwork collage concept interior design  rental sketch studio дизайн интерьера","width":1440,"height":659,"thumb":"assets/previews/image-65b86aa304c4-thumb.webp"},{"type":"text","lines":["REALIZATION"]},{"type":"image","src":"assets/images/image-8c36f860a02c.webp","alt":"","width":1200,"height":800,"thumb":"assets/previews/image-8c36f860a02c-thumb.webp"},{"type":"image","src":"assets/images/image-2605dc456050.webp","alt":"","width":1200,"height":800,"thumb":"assets/previews/image-2605dc456050-thumb.webp"},{"type":"image","src":"assets/images/image-a0bffb3900f7.webp","alt":"","width":1200,"height":800,"thumb":"assets/previews/image-a0bffb3900f7-thumb.webp"},{"type":"image","src":"assets/images/image-24215f85cdc0.webp","alt":"","width":1200,"height":800,"thumb":"assets/previews/image-24215f85cdc0-thumb.webp"},{"type":"image","src":"assets/images/image-a4145f6a0961.webp","alt":"","width":1200,"height":800,"thumb":"assets/previews/image-a4145f6a0961-thumb.webp"},{"type":"text","lines":["THANKS FOR WATCHING!"]}],"coverRatio":"808 / 632"}];
const gallery=document.querySelector('.gallery'), orbit=document.querySelector('.gallery-orbit'), grid=document.querySelector('.project-orbit'), caseView=document.querySelector('.case-view');
const feed=document.querySelector('.case-feed'), mediaQuery=matchMedia('(max-width:580px)');
const q=s=>document.querySelector(s);
const labels={
 'mop-zhk':['Входная зона ЖК','Резиденции Сколково · 2025'],
 'school-750':['Школа на 750 мест','2024 · Визуализация'],
 'masna-apartment-in-prague':['Masna','Прага · 2025'],
 'seifertova-apartment-in-prague':['Seifertova','Квартира в Праге'],
 'aristocrat':['Aristocrat','Уфа · 2021'],
 'sky-20':['Sky 20','Москва · 2021'],
 'jecna-2':['Ječná 2','Прага · 2021'],
 'jecna':['Ječná','Прага · 2021'],
 'opletalova':['Opletalova','Прага · 2021']
};
let activeIndex=0,activeProject=null,slideIndex=0,slides=[],showTimer,lastCard,drag=null,suppressClick=0,wheelTime=0,wheelAccum=0,wheelLast=0,wheelLocked=false,wheelIdleTimer,wheelPrev=0,wheelPeak=0,wheelDirection=0,wheelFalling=false;
const cards=[], indexCards=[];
let orbitPosition=0,orbitTarget=0,orbitFrame=null,orbitAnimating=false;
const menu=q('.site-menu'),curtain=q('.transition-curtain'),navigationLayer=q('.navigation-layer');

/* Original, restrained interface cues. Audio is off until explicitly enabled. */
const utilities=q('.site-utilities'),audioToggle=q('.audio-toggle'),introAudio=q('.intro-audio'),moscowClock=q('#moscow-time');
const moscowFormat=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function updateClock(){moscowClock.textContent=moscowFormat.format(new Date());moscowClock.dateTime=new Date().toISOString()}
updateClock();setInterval(updateClock,1000);
let soundEnabled=false,soundContext=null,soundMaster=null,lastSound={};
function stopSounds(){if(soundMaster&&soundContext){const t=soundContext.currentTime;soundMaster.gain.cancelScheduledValues(t);soundMaster.gain.setTargetAtTime(0,t,.015)}}
function unlockSound(){
 if(!soundEnabled)return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 try{
  if(!soundContext){soundContext=new AC();soundMaster=soundContext.createGain();soundMaster.gain.value=.3;soundMaster.connect(soundContext.destination)}
  soundMaster.gain.cancelScheduledValues(soundContext.currentTime);soundMaster.gain.setTargetAtTime(.3,soundContext.currentTime,.015);
  if(soundContext.state==='suspended')soundContext.resume().catch(()=>{});
 }catch(e){}
}
function interfaceSound(kind='click'){
 if(!soundEnabled||!soundContext||soundContext.state!=='running')return;
 const t=soundContext.currentTime,now=performance.now();
 if(now-(lastSound[kind]||-1000)<90)return;lastSound[kind]=now;
 const patterns={
  click:[[490,390,.075,.09,0]],
  page:[[200,112,.19,.075,0],[350,235,.16,.03,.025]],
  step:[[180,132,.072,.062,0]],
  reveal:[[290,420,.15,.043,0],[440,550,.12,.034,.075],[610,740,.15,.028,.14]],
  hover:[[450,490,.07,.032,0]],
  enabled:[[420,520,.09,.07,0],[620,660,.1,.045,.065]]
 };
 for(const [f1,f2,len,vol,delay] of (patterns[kind]||patterns.click)){
  const start=t+delay,osc=soundContext.createOscillator(),gain=soundContext.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(f1,start);osc.frequency.exponentialRampToValueAtTime(f2,start+len);
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(vol,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+len);
  osc.connect(gain);gain.connect(soundMaster);osc.start(start);osc.stop(start+len+.012);
  osc.onended=()=>{osc.disconnect();gain.disconnect()};
 }
}
let stepNoise=null;
function footstep(index){
 if(!soundEnabled||!soundContext||soundContext.state!=='running')return;
 const ac=soundContext,t=ac.currentTime;
 if(!stepNoise){
  stepNoise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.12),ac.sampleRate);
  const a=stepNoise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 }
 const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
 source.buffer=stepNoise;source.playbackRate.value=index%2?.95:1.05;
 filter.type='lowpass';filter.frequency.value=index%2?1150:1450;filter.Q.value=.7;
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.32,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+.105);
 source.connect(filter);filter.connect(gain);gain.connect(soundMaster);source.start(t);source.stop(t+.12);
 source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect()};
 const thud=ac.createOscillator(),body=ac.createGain();thud.type='sine';thud.frequency.setValueAtTime(index%2?102:118,t);thud.frequency.exponentialRampToValueAtTime(52,t+.075);
 body.gain.setValueAtTime(.0001,t);body.gain.exponentialRampToValueAtTime(.19,t+.007);body.gain.exponentialRampToValueAtTime(.0001,t+.085);
 thud.connect(body);body.connect(soundMaster);thud.start(t);thud.stop(t+.095);thud.onended=()=>{thud.disconnect();body.disconnect()};
}
function toggleAudio(){
 soundEnabled=!soundEnabled;
 for(const control of [audioToggle,introAudio]){
  control.setAttribute('aria-pressed',String(soundEnabled));control.setAttribute('aria-label',soundEnabled?'Выключить звук':'Включить звук');
  control.querySelector('strong').textContent=soundEnabled?'вкл':'выкл';
 }
 if(soundEnabled){unlockSound();if(!playing){if(soundContext?.state==='running')interfaceSound('enabled');else soundContext?.resume().then(()=>interfaceSound('enabled')).catch(()=>{})}}else stopSounds();
}
audioToggle.addEventListener('click',toggleAudio);
introAudio.addEventListener('click',toggleAudio);
document.addEventListener('pointerdown',()=>{if(soundEnabled&&soundContext?.state!=='running')unlockSound()},{passive:true});
document.addEventListener('pointerover',e=>{const target=e.target.closest?.('.about-object');if(target&&!target.contains(e.relatedTarget))interfaceSound('hover')},{passive:true});

let page='works',transitioning=false,pendingHistoryRoute=null;
const contactsDialog=q('#contacts-card'),contactsButton=q('[data-page="contacts"]');
let contactsCloseTimer,contactDrag=null;
const contactPaper=q('.contacts-card');
function resetContactPosition(){
 if(contactDrag)endContactDrag({pointerId:contactDrag.id});
 contactPaper.classList.remove('has-dragged','is-dragging');
 contactPaper.style.removeProperty('left');contactPaper.style.removeProperty('top');
}
function endContactDrag(e){
 if(!contactDrag||e.pointerId!==contactDrag.id)return;
 contactDrag=null;contactPaper.classList.remove('is-dragging');
 if(contactPaper.hasPointerCapture(e.pointerId))contactPaper.releasePointerCapture(e.pointerId);
}
function constrainContact(x,y){
 const w=contactPaper.offsetWidth,h=contactPaper.offsetHeight;
 const tilt=parseFloat(getComputedStyle(contactPaper).getPropertyValue('--paper-tilt'))||0;
 const r=Math.abs(tilt)*Math.PI/180;
 const halfW=(w*Math.cos(r)+h*Math.sin(r))/2,halfH=(h*Math.cos(r)+w*Math.sin(r))/2;
 const clampCenter=(v,half,size)=>{const lo=half+8,hi=size-half-8;return lo>hi?size/2:Math.min(hi,Math.max(lo,v))};
 return [clampCenter(x,halfW,innerWidth),clampCenter(y,halfH,innerHeight)];
}
contactPaper.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||contactsDialog.classList.contains('is-closing'))return;
 if(e.target.closest('button,a,input,textarea,select')||e.target===contactPaper&&e.clientX>contactPaper.getBoundingClientRect().right-12)return;
 if(e.pointerType==='touch'&&!e.target.closest('h2'))return;
 const rect=contactPaper.getBoundingClientRect();
 contactDrag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:rect.left+rect.width/2,cy:rect.top+rect.height/2,moved:false};
});
contactPaper.addEventListener('pointermove',e=>{
 if(!contactDrag||e.pointerId!==contactDrag.id)return;
 const dx=e.clientX-contactDrag.x,dy=e.clientY-contactDrag.y;
 if(!contactDrag.moved&&Math.hypot(dx,dy)<5)return;
 if(!contactDrag.moved){
  contactDrag.moved=true;contactPaper.setPointerCapture(e.pointerId);
  contactPaper.classList.add('is-dragging','has-dragged');
 }
 const [x,y]=constrainContact(contactDrag.cx+dx,contactDrag.cy+dy);
 contactPaper.style.left=x+'px';contactPaper.style.top=y+'px';e.preventDefault();
});
contactPaper.addEventListener('pointerup',endContactDrag);
contactPaper.addEventListener('pointercancel',endContactDrag);
contactPaper.addEventListener('lostpointercapture',endContactDrag);
window.addEventListener('resize',()=>{if(contactsDialog.open&&!contactsDialog.classList.contains('is-closing'))resetContactPosition()});

function hydrateImages(root){
 for(const el of root.querySelectorAll('img[data-src]')){el.src=el.dataset.src;el.removeAttribute('data-src')}
 for(const el of root.querySelectorAll('[data-deferred-style]')){el.style.cssText=el.dataset.deferredStyle;el.removeAttribute('data-deferred-style')}
}
function openContacts(){
 if(contactsDialog.open)return;
 hydrateImages(contactsDialog);
 clearTimeout(contactsCloseTimer);
 contactsDialog.classList.remove('is-closing');resetContactPosition();contactsDialog.showModal();
 contactsButton.setAttribute('aria-expanded','true');interfaceSound('reveal');
}
function closeContacts(immediate=false){
 if(!contactsDialog.open)return;
 if(contactsDialog.classList.contains('is-closing')&&!immediate)return;
 clearTimeout(contactsCloseTimer);
 const done=()=>{contactsDialog.close();contactsDialog.classList.remove('is-closing');resetContactPosition();contactsButton.setAttribute('aria-expanded','false')};
 if(immediate||motion.matches){done();return}
 if(contactDrag)endContactDrag({pointerId:contactDrag.id});
 contactsDialog.classList.add('is-closing');contactsCloseTimer=setTimeout(done,410);
}
q('.contacts-close').addEventListener('click',()=>closeContacts());
contactsDialog.addEventListener('cancel',e=>{e.preventDefault();closeContacts()});
contactsDialog.addEventListener('click',e=>{
 if(e.target===contactsDialog)closeContacts();
});
contactsDialog.addEventListener('close',()=>{contactsButton.setAttribute('aria-expanded','false');if(!transitioning)contactsButton.focus({preventScroll:true})});


const aboutPage=q('#about-page'),aboutPopover=q('.about-popover');

const artboard=q('.about-artboard'), closedHead=q('.about-closed'), openScene=q('.about-open-scene');
let aboutOpenTimer;
function resetAboutScene(){
 clearTimeout(aboutOpenTimer);
 artboard.dataset.state='closed';
 artboard.classList.remove('is-interactive');
 closedHead.setAttribute('aria-expanded','false');
 closedHead.removeAttribute('tabindex');
 openScene.setAttribute('aria-hidden','true');openScene.inert=true;
 for(const el of openScene.querySelectorAll('button'))el.tabIndex=-1;
}
function revealAboutScene(){
 if(artboard.dataset.state!=='closed')return;
 interfaceSound('reveal');artboard.dataset.state='open';closedHead.setAttribute('aria-expanded','true');closedHead.tabIndex=-1;
 const activate=()=>{if(artboard.dataset.state!=='open')return;openScene.inert=false;openScene.setAttribute('aria-hidden','false');artboard.classList.add('is-interactive');for(const el of openScene.querySelectorAll('button'))el.tabIndex=0;if(document.activeElement===closedHead)openScene.querySelector('button').focus({preventScroll:true});};
 if(motion.matches)activate();else aboutOpenTimer=setTimeout(activate,1800);
}
function closeAboutScene(){
 if(artboard.dataset.state!=='open')return;
 clearTimeout(aboutOpenTimer);
 closeAboutPopover(false,true);
 interfaceSound('reveal');
 const restore=openScene.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
 artboard.dataset.state='closing';artboard.classList.remove('is-interactive');
 closedHead.setAttribute('aria-expanded','false');
 openScene.inert=true;openScene.setAttribute('aria-hidden','true');
 for(const el of openScene.querySelectorAll('button'))el.tabIndex=-1;
 const finish=()=>{resetAboutScene();if(restore&&!aboutPage.hidden)closedHead.focus({preventScroll:true})};
 if(motion.matches)finish();else aboutOpenTimer=setTimeout(finish,760);
}
closedHead.addEventListener('click',revealAboutScene);

const interestInfo={"books":{"title":"Миры, которые мне снятся","paragraphs":["Я пишу книгу о параллельных вселенных и небольшие рассказы. Самое необычное в этой книге — её сюжет приходит ко мне во снах.","Иногда мне кажется, будто кто-то из другой вселенной хочет, чтобы именно я рассказала их историю. Я документирую то, что мне снится: записываю подробности, делаю наброски персонажей, сцен и предметов.","Постепенно из снов, записей и рисунков складывается целый мир. Так история получает форму и становится чем-то, что можно передать другим."],"photos":[{"src":"assets/images/image-8198baa34553.webp","alt":"Персонаж книги о параллельных вселенных"},{"src":"assets/images/image-984cc603899e.webp","alt":"Зарисовки персонажей в скетчбуке Ирины"},{"src":"assets/images/image-3204cbe73f90.webp","alt":"Зарисовки деталей и предметов из мира книги"},{"src":"assets/images/worlds-library-01.jpg","alt":"Библиотека из мира книги, ракурс 1","caption":"Библиотека из мира книги"},{"src":"assets/images/worlds-library-02.jpg","alt":"Библиотека из мира книги, ракурс 2","caption":"Библиотека из мира книги"},{"src":"assets/images/worlds-library-03.jpg","alt":"Библиотека из мира книги, ракурс 3","caption":"Библиотека из мира книги"},{"src":"assets/images/worlds-character.jpg","alt":"Персонаж книги: варианты образа и наброски","caption":"Персонаж книги: варианты образа и наброски"}],"caption":"Персонаж и зарисовки к книге","carousel":true},"yoga":{"title":"Йога","paragraphs":["Йога — одно из занятий, которые всегда заряжают меня и возвращают силы. Мне нравится находить время для движения и переключаться с рабочих задач.","Вместе с прогулками на воде и походами в горы она помогает мне сохранять ощущение энергии и баланса."],"photos":[{"src":"assets/images/image-041c472c8a13.webp","alt":"Коврик для йоги"}]},"music":{"title":"Музыка","paragraphs":["Не представляю своей жизни без музыки, рисования и книг. Музыка — одна из тех вещей, без которых мне сложно представить свой день.","Мне важно, чтобы в жизни оставалось место тому, что вдохновляет, даёт силы и открывает что-то новое."]},"drawing":{"title":"Рисовать и создавать","paragraphs":["Мне нравится воплощать свои идеи за пределами цифрового пространства. Работаю с кожей и деревом, экспериментирую с печатными техниками. Создаю самые разные вещи — от небольших кожаных аксессуаров, например чехла, до мебели."],"photos":[{"src":"assets/images/image-2663dcddaae0.webp","alt":"Ирина в кресле рядом со столом, которые она сделала сама","caption":"Кресло и стол моей работы"},{"src":"assets/images/image-a4ffb7994352.webp","alt":"Кресло и стол, сделанные Ириной","caption":"Мебель: работа с деревом"},{"src":"assets/images/image-22f0c59ef3d9.webp","alt":"Настольный светильник","caption":"Настольный светильник"},{"src":"assets/images/image-1d9304cdb5b4.webp","alt":"Изделие из кожи, сделанное Ириной","caption":"Кожаный чехол ручной работы"},{"src":"assets/images/image-31853617153e.webp","alt":"Ирина в процессе печати рисунка","caption":"Эксперименты с печатными техниками"}],"caption":"","carousel":true},"water":{"title":"На воде","paragraphs":["Люблю прогулки на сапах и сплавы. Вода, движение, возможность сменить обстановку — всё это даёт мне силы.","Время на природе для меня — возможность переключиться и вернуться к привычным делам с новой энергией."],"photos":[{"src":"assets/images/image-d5683ccaa10b.webp","alt":"Ирина на сапе среди кувшинок"},{"src":"assets/images/image-d9dac07141c5.webp","alt":"Ирина на сапе у берега"},{"src":"assets/images/image-be40d7a0c983.webp","alt":"Ирина на сапе возле скал"}],"carousel":true},"mountains":{"title":"Урал и горы","paragraphs":["Я родом с Урала. Люблю походы в горы и прогулки на природе.","Горы, вода и движение — то, что всегда меня заряжает. Возможность побыть на природе и сменить привычную обстановку для меня очень важна."],"photos":[{"src":"assets/images/image-24c7b667af0b.webp","alt":"Ирина на фоне горной долины"},{"src":"assets/images/image-c3813ff20016.webp","alt":"Прогулка среди скал"},{"src":"assets/images/image-b42f3cb5a2ed.webp","alt":"Перекус во время похода"}],"carousel":true},"dragon":{"title":"Драконы в Blender","paragraphs":["Периодически леплю драконов в Blender. Мне нравится превращать фантазийных существ в объёмные формы, которые можно рассмотреть с разных сторон.","Это ещё один способ воплощать собственные идеи в жизнь. Сам процесс создания чего-то своими руками даёт мне много энергии."],"photos":[{"src":"assets/images/dragon-blender-01.jpg","alt":"Скульптура дракона в Blender, первый ракурс"},{"src":"assets/images/dragon-blender-02.jpg","alt":"Скульптура дракона в Blender, второй ракурс"}],"carousel":true},"values":{"title":"Любопытство","paragraphs":["Очень ценю в людях хорошее чувство юмора, живость ума и жажду знаний. Мне близко желание открывать для себя новое.","Мне нравится, когда есть возможность удивляться, учиться и создавать — и когда рядом люди, которым это тоже интересно."]}};

let lastInterest=null,interestAnimation=null,interestDrag=null;
function resetInterestPosition(){
 interestDrag=null;aboutPopover.classList.remove('is-dragging');
 aboutPopover.style.removeProperty('left');aboutPopover.style.removeProperty('top');
}
function endInterestDrag(e){
 if(!interestDrag||e.pointerId!==interestDrag.id)return;
 interestDrag=null;aboutPopover.classList.remove('is-dragging');
 if(aboutPopover.hasPointerCapture(e.pointerId))aboutPopover.releasePointerCapture(e.pointerId);
}
function constrainPaper(x,y){
 const w=aboutPopover.offsetWidth,h=aboutPopover.offsetHeight;
 const tilt=parseFloat(getComputedStyle(aboutPopover).getPropertyValue('--paper-tilt'))||0;
 const r=Math.abs(tilt)*Math.PI/180;
 const halfW=(w*Math.cos(r)+h*Math.sin(r))/2,halfH=(h*Math.cos(r)+w*Math.sin(r))/2;
 const clampCenter=(v,half,size)=>{const lo=half+8,hi=size-half-8;return lo>hi?size/2:Math.min(hi,Math.max(lo,v))};
 return [clampCenter(x,halfW,innerWidth),clampCenter(y,halfH,innerHeight)];
}
aboutPopover.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||aboutPopover.classList.contains('is-leaving'))return;
 if(e.target.closest('button,a,input,textarea,select')||e.target===aboutPopover&&e.clientX>aboutPopover.getBoundingClientRect().right-12)return;
 // On touch, the image and title act as handles so vertical text scrolling remains native.
 if(e.pointerType==='touch'&&!e.target.closest('.interest-media,h3'))return;
 if(interestAnimation){interestAnimation.cancel();interestAnimation=null}
 const rect=aboutPopover.getBoundingClientRect();
 interestDrag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:rect.left+rect.width/2,cy:rect.top+rect.height/2,moved:false};
});
aboutPopover.addEventListener('pointermove',e=>{
 if(!interestDrag||e.pointerId!==interestDrag.id)return;
 const dx=e.clientX-interestDrag.x,dy=e.clientY-interestDrag.y;
 if(!interestDrag.moved&&Math.hypot(dx,dy)<5)return;
 if(!interestDrag.moved){interestDrag.moved=true;aboutPopover.setPointerCapture(e.pointerId);aboutPopover.classList.add('is-dragging')}
 const [x,y]=constrainPaper(interestDrag.cx+dx,interestDrag.cy+dy);
 aboutPopover.style.left=x+'px';aboutPopover.style.top=y+'px';e.preventDefault();
});
aboutPopover.addEventListener('pointerup',endInterestDrag);
aboutPopover.addEventListener('pointercancel',endInterestDrag);
aboutPopover.addEventListener('lostpointercapture',endInterestDrag);
window.addEventListener('resize',()=>{if(!aboutPopover.hidden)resetInterestPosition()});
function closeAboutPopover(restore=false,immediate=false){
 if(interestAnimation){interestAnimation.cancel();interestAnimation=null}
 if(aboutPopover.hidden)return;
 const target=lastInterest;lastInterest=null;
 if(restore&&target)target.focus({preventScroll:true});
 if(interestDrag)endInterestDrag({pointerId:interestDrag.id});
 if(immediate||motion.matches){aboutPopover.hidden=true;aboutPopover.classList.remove('is-leaving');resetInterestPosition();return}
 aboutPopover.classList.add('is-leaving');
 interestAnimation=aboutPopover.animate([
  {opacity:1,transform:'translate(-50%,-50%) rotate(var(--paper-tilt)) scale(1)'},
  {opacity:0,transform:'translate(-50%,-50%) translate(36px,14px) rotate(3deg) scale(.93)'}
 ],{duration:280,easing:'cubic-bezier(.5,0,.7,.25)',fill:'forwards'});
 const animation=interestAnimation;
 animation.onfinish=()=>{if(interestAnimation!==animation)return;aboutPopover.hidden=true;aboutPopover.classList.remove('is-leaving');animation.cancel();interestAnimation=null;resetInterestPosition()};
}
function showInterest(target){
 const item=interestInfo[target.dataset.interest];if(!item)return;
 interfaceSound('click');if(interestAnimation){interestAnimation.cancel();interestAnimation=null}resetInterestPosition();aboutPopover.classList.remove('is-leaving');lastInterest=target;
 aboutPopover.dataset.kind=target.dataset.interest;
 aboutPopover.querySelector('h3').textContent=item.title;
 const body=aboutPopover.querySelector('.interest-story'),media=aboutPopover.querySelector('.interest-media'),caption=aboutPopover.querySelector('.interest-caption');
 body.replaceChildren(...item.paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p}));
 media.replaceChildren();media.classList.remove('is-drawing','is-carousel','is-single-photo');
 const updateCaption=(photo)=>{const label=photo?.caption||item.caption||'';caption.textContent=label;caption.hidden=!label};
 updateCaption(item.photos?.[0]);
 if(item.carousel&&item.photos?.length){
  media.classList.add('is-carousel');
  let photoIndex=0;
  const frame=document.createElement('div');frame.className='interest-carousel-frame';
  frame.setAttribute('aria-live','polite');
  const img=document.createElement('img');img.draggable=false;frame.append(img);
  const showPhoto=()=>{const photo=item.photos[photoIndex];img.src=photo.src;img.alt=photo.alt;updateCaption(photo)};
  const arrow=(direction,glyph,label)=>{
   const btn=document.createElement('button');btn.className='interest-carousel-arrow';btn.type='button';
   btn.textContent=glyph;btn.setAttribute('aria-label',label);
   btn.addEventListener('click',()=>{photoIndex=(photoIndex+direction+item.photos.length)%item.photos.length;showPhoto();interfaceSound('step')});
   return btn;
  };
  media.append(arrow(-1,'←','Предыдущая фотография'),frame,arrow(1,'→','Следующая фотография'));
  showPhoto();
 }else if(item.photos?.length){
  if(item.photos.length===1)media.classList.add('is-single-photo');
  for(const photo of item.photos){const img=document.createElement('img');img.src=photo.src;img.alt=photo.alt;media.append(img)}
 }else if(target.dataset.interest!=='values'){
  const source=target.querySelector('img');if(source){const img=document.createElement('img');img.src=source.src;img.alt='';media.classList.add('is-drawing');media.append(img)}
 }
 media.hidden=!media.childElementCount;
 aboutPopover.hidden=false;aboutPopover.scrollTop=0;
 const index=Array.from(openScene.querySelectorAll('[data-interest]')).indexOf(target);
 aboutPopover.style.setProperty('--paper-tilt',index%2===0?'-3deg':'2deg');
 if(!motion.matches){
  const origin=target.getBoundingClientRect(),card=aboutPopover.getBoundingClientRect();
  const dx=(origin.left+origin.width/2-card.left-card.width/2)*.55,dy=(origin.top+origin.height/2-card.top-card.height/2)*.55;
  interestAnimation=aboutPopover.animate([
   {opacity:0,transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) rotate(7deg) scale(.78)'},
   {opacity:1,transform:'translate(-50%,-50%) rotate(var(--paper-tilt)) scale(1)'}
  ],{duration:470,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
  const animation=interestAnimation;animation.onfinish=()=>{if(interestAnimation===animation){animation.cancel();interestAnimation=null}};
 }
 aboutPopover.querySelector('.about-popover-close').focus({preventScroll:true});
}
aboutPage.addEventListener('click',e=>{
 if(e.target.closest('[data-head-toggle]')){closeAboutScene();return}
 const target=e.target.closest('[data-interest]');
 if(target){showInterest(target);return}
 if(e.target.closest('.about-popover-close')){closeAboutPopover(true);return}
 if(!aboutPopover.hidden&&!e.target.closest('.about-popover'))closeAboutPopover();
});
document.addEventListener('keydown',e=>{if(contactsDialog.open||e.key!=='Escape'||aboutPage.hidden)return;if(!aboutPopover.hidden){e.preventDefault();closeAboutPopover(true)}else if(artboard.dataset.state==='open'){e.preventDefault();closeAboutScene()}});

function setPage(next){
 closeAboutPopover(false,true);
 if(page!==next)resetAboutScene();
 page=next;
 if(next==='about')hydrateImages(aboutPage);
 q('#about-page').hidden=next!=='about';
 gallery.inert=next!=='works'||!caseView.hidden;
 for(const btn of menu.querySelectorAll('button')){if(btn.dataset.page===next)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current')}
}
function transitionTo(title,action){
 if(transitioning)return;transitioning=true;interfaceSound('page');
 if(motion.matches){action();transitioning=false;flushHistoryRoute();return}
 curtain.querySelector('span').textContent=title;
 curtain.classList.remove('departing');curtain.classList.add('covering');
 setTimeout(()=>{
  action();
  setTimeout(()=>{curtain.classList.remove('covering');curtain.classList.add('departing');setTimeout(()=>{curtain.classList.remove('departing');transitioning=false;flushHistoryRoute()},560)},230);
 },520);
}
menu.addEventListener('pointerover',e=>{const target=e.target.closest('button[data-page]');if(target?.dataset.page==='about')hydrateImages(aboutPage);else if(target?.dataset.page==='contacts')hydrateImages(contactsDialog)},{passive:true});
menu.addEventListener('click',e=>{
 const target=e.target.closest('button[data-page]');if(!target||transitioning)return;const next=target.dataset.page;
 if(next==='contacts'){openContacts();return;}
 if(next==='about')hydrateImages(aboutPage);
 if(next===page&&caseView.hidden)return;
 navigatePortfolio({page:next,index:activeIndex,project:null});
});

const details={"mop-zhk":{"description":"Интерьерная концепция входной зоны первого этажа ЖК «Резиденции Сколково».","facts":[["Роль","Визуализация\nМоушн-дизайн"],["Год / период","Февраль — июнь 2025 (В работе)"],["Инструменты","3ds Max, Corona\nPremiere Pro, Photoshop"]]},"school-750":{"description":"Интерьерная концепция образовательного пространства.","facts":[["Роль","Визуализация"],["Год / период","Август — ноябрь 2024"],["Инструменты","3ds Max, Corona\nPhotoshop"]]},"masna-apartment-in-prague":{"description":"Интерьер квартиры для краткосрочной аренды.","facts":[["Роль","Дизайн и концепция"],["Год / период","2025"],["Локация","Прага"]]},"seifertova-apartment-in-prague":{"description":"Интерьер квартиры в Праге.","facts":[["Локация","Прага"]]},"aristocrat":{"description":"Визуализация интерьера частной квартиры. Концепция — LauraDesign. Площадь — 89,5.","facts":[["Роль","Визуализация"],["Год / период","2021"],["Локация","Уфа"]]},"sky-20":{"description":"Визуализация интерьера частной квартиры площадью 47,48 м². Концепция — LauraDesign.","facts":[["Роль","Визуализация"],["Год / период","2021"],["Локация","Москва"]]},"jecna-2":{"description":"Интерьер квартиры для краткосрочной аренды.","facts":[["Роль","Дизайн и концепция"],["Год / период","2021"],["Локация","Прага"]]},"jecna":{"description":"Интерьер квартиры для краткосрочной аренды.","facts":[["Роль","Дизайн и концепция"],["Год / период","2021"],["Локация","Прага"]]},"opletalova":{"description":"Интерьер квартиры для краткосрочной аренды.","facts":[["Роль","Дизайн и концепция"],["Год / период","2021"],["Локация","Прага"]]}};

function titleOf(p){return labels[p.folder]?.[0]||p.title}
function wrap(n){return (n%projects.length+projects.length)%projects.length}
function distance(i){const n=projects.length;return ((i-orbitPosition+n/2)%n+n)%n-n/2}
function syncSelection(){
 const next=wrap(Math.round(orbitPosition));if(next!==activeIndex){activeIndex=next;updateInfo();interfaceSound('step')}
}
function layoutOrbit(){
 const mobile=mediaQuery.matches;
 const h=window.innerHeight,w=window.innerWidth, step=mobile?Math.min(h*.31,w*.61):h*.48;
 cards.forEach((card,i)=>{
  let d=distance(i),a=Math.abs(d);
  const cover=card.querySelector('img[data-src]');if(cover&&a<3.1){cover.fetchPriority=a<.55?'high':'low';cover.src=cover.dataset.src;cover.removeAttribute('data-src')}
  let x=mobile?-d*(w*.045):-d*(w*.087),y=d*step,z=-Math.min(a,4)*85;
  let scale=Math.max(.65,1-a*.055),opacity=Math.max(0,Math.min(1,(2.75-a)/.45));
  let data={'--x':x+'px','--y':y+'px','--z':z+'px','--rz':(-d*4.5)+'deg','--ry':(-d*10)+'deg','--rx':(d*3)+'deg','--scale':scale,'--opacity':opacity,'--depth':String(10-Math.round(a*2)),'--hit':a<2.6?'auto':'none'};
  Object.entries(data).forEach(([k,v])=>card.style.setProperty(k,v));card.dataset.active=String(i===activeIndex);card.tabIndex=i===activeIndex?0:-1;card.setAttribute('aria-hidden',a>2.65?'true':'false');
  let ix=indexCards[i];if(ix){
   let fade=a<=1?1-.56*a:Math.max(0,.44-(a-1)*.23);
   ix.style.setProperty('--offset',d*(mobile?56:Math.min(150,h*.17))+'px');ix.style.setProperty('--fade',fade);ix.style.setProperty('--click',a<2.6?'auto':'none');ix.dataset.active=String(i===activeIndex);ix.tabIndex=i===activeIndex?0:-1;ix.setAttribute('aria-hidden',a>2.6?'true':'false');
  }
 });
}
function stopOrbit(){
 if(orbitFrame!==null)cancelAnimationFrame(orbitFrame);orbitFrame=null;orbitAnimating=false
}
function animateOrbit(){
 stopOrbit();
 if(motion.matches){orbitPosition=orbitTarget;syncSelection();layoutOrbit();return}
 const from=orbitPosition,to=orbitTarget,delta=to-from;
 if(Math.abs(delta)<.002){orbitPosition=to;syncSelection();layoutOrbit();return}
 const duration=Math.min(840,500+Math.abs(delta)*120),start=performance.now();orbitAnimating=true;
 function tick(now){
  const t=Math.max(0,Math.min(1,(now-start)/duration)),ease=t*t*(3-2*t);
  orbitPosition=from+delta*ease;syncSelection();layoutOrbit();
  if(t<1)orbitFrame=requestAnimationFrame(tick);
  else{orbitPosition=to;orbitTarget=to;orbitFrame=null;orbitAnimating=false;syncSelection();layoutOrbit()}
 }
 orbitFrame=requestAnimationFrame(tick)
}
function renderFacts(container,p){
 container.replaceChildren();let d=details[p.folder]||{};
 const values=Object.fromEntries(d.facts||[]);let row=1;
 function add(key,value,start,end,rowNum){
  if(!value)return;
  const group=document.createElement('div');group.className='fact-group';
  const label=document.createElement('span');label.className='fact-label';label.textContent=key;
  const item=document.createElement('span');item.className='fact-value';item.textContent=value;
  label.style.gridColumn=String(start);item.style.gridColumn=(start+1)+' / '+end;
  label.style.gridRow=item.style.gridRow=String(rowNum);group.append(label,item);container.append(group)
 }
 if(container.classList.contains('project-facts')){
  add('Роль',values['Роль'],1,3,1);add('Год / период',values['Год / период'],3,5,1);
  add('Локация',values['Локация'],1,5,2);add('Инструменты',values['Инструменты'],1,5,3);return
 }
 if(d.description){add('О проекте',d.description,1,5,row);row++}
 if(values['Роль']||values['Год / период']){
  if(values['Роль']&&values['Год / период']){add('Роль',values['Роль'],1,3,row);add('Год / период',values['Год / период'],3,5,row)}
  else if(values['Роль'])add('Роль',values['Роль'],1,5,row);
  else add('Год / период',values['Год / период'],1,5,row);
  row++
 }
 if(values['Локация']){add('Локация',values['Локация'],1,5,row);row++}
 if(values['Инструменты'])add('Инструменты',values['Инструменты'],1,5,row);
}
function updateInfo(){renderFacts(q('.project-facts'),projects[activeIndex])}
function setActive(i){const n=projects.length,delta=((i-orbitPosition+n/2)%n+n)%n-n/2;orbitTarget=orbitPosition+delta;orbitTarget=Math.round(orbitTarget);animateOrbit()}
function stepOrbit(step){orbitTarget=Math.round(orbitTarget)+step;orbitTarget=Math.max(Math.floor(orbitPosition)-2,Math.min(Math.ceil(orbitPosition)+2,orbitTarget));animateOrbit()}
function renderGallery(){
 projects.forEach((p,i)=>{
 const b=document.createElement('button');b.type='button';b.className='project-card';b.style.setProperty('--cover-ratio',p.coverRatio||'4 / 3');b.setAttribute('aria-label',titleOf(p));const img=document.createElement('img');img.dataset.src=p.cover;img.decoding='async';img.alt='';b.append(img);
 b.addEventListener('click',()=>{if(performance.now()<suppressClick)return;if(i===activeIndex&&!orbitAnimating)openCase(p,b);else setActive(i)});
 grid.append(b);cards.push(b);
 const ix=document.createElement('button');ix.type='button';ix.className='project-index-item';ix.setAttribute('aria-label',titleOf(p));const name=document.createElement('span');name.className='index-name';name.textContent=titleOf(p);const desc=document.createElement('span');desc.className='index-desc';desc.textContent=details[p.folder]?.description||'';ix.append(name,desc);
 ix.addEventListener('click',()=>{if(i===activeIndex&&!orbitAnimating)openCase(p,b);else setActive(i)});q('.project-index').append(ix);indexCards.push(ix);
 });
 layoutOrbit();updateInfo();
}
function showGallery(){
 clearTimeout(showTimer);showTimer=setTimeout(()=>{
  gallery.classList.remove('no-motion');
  menu.hidden=false;utilities.hidden=false;
  navigationLayer.classList.remove('no-motion');
  // Establish the same offscreen starting position before both layers move.
  void gallery.offsetWidth;void navigationLayer.offsetWidth;
  gallery.classList.add('shown');navigationLayer.classList.add('shown');
  navigationLayer.inert=false;navigationLayer.setAttribute('aria-hidden','false');
  gallery.inert=false;gallery.setAttribute('aria-hidden','false');document.body.classList.add('gallery-active');page='works';setPage('works');
 },motion.matches?0:280);
}
function hideGallery(){
 clearTimeout(showTimer);clearTimeout(wheelIdleTimer);wheelLocked=false;wheelAccum=0;gallery.classList.add('no-motion');gallery.classList.remove('shown');gallery.inert=true;gallery.setAttribute('aria-hidden','true');document.body.classList.remove('gallery-active');navigationLayer.classList.add('no-motion');navigationLayer.classList.remove('shown');navigationLayer.inert=true;navigationLayer.setAttribute('aria-hidden','true');menu.hidden=true;utilities.hidden=true;q('#about-page').hidden=true;closeContacts(true);resetAboutScene();page='works';closeCase(false);
}
function renderCase(p,card){
 lastCard=card;activeProject=p;
 q('.case-title').textContent=titleOf(p);renderFacts(q('.case-facts'),p);
 feed.replaceChildren();const thumbnails=q('.case-thumbnails');thumbnails.replaceChildren();
 let mediaIndex=0;
 for(const [blockIndex,b] of p.blocks.entries()){
  if(b.type==='text'){
   // Header metadata is displayed once in the facts sidebar, not again in the feed.
   if(blockIndex===0 && (b.lines||[]).some(line=>/^(Type\s*\||Интерьерная концепция)/i.test(line)))continue;
   if((b.lines||[]).length===1 && /^thanks for watc(?:h)?ing!?$/i.test(b.lines[0].trim()))continue;
   const part=document.createElement('div');part.className='case-text-block';
   for(const line of b.lines||[]){const node=document.createElement('p');node.textContent=/^[A-Z0-9\s!&'’.-]{5,}$/.test(line)?line.charAt(0)+line.slice(1).toLowerCase():line;part.append(node)}
   if(part.childElementCount)feed.append(part);
  }else if(b.type==='image'||b.type==='video'){
   const figure=document.createElement('figure');figure.className='case-media';
   let media=document.createElement(b.type==='video'?'video':'img');mediaIndex++;
   if(b.type==='video'){media.controls=true;media.playsInline=true;media.preload='metadata';media.width=720;media.height=1280}
   else{media.alt=titleOf(p)+' — '+mediaIndex;media.loading=mediaIndex>1?'lazy':'eager';media.decoding='async';if(b.width&&b.height){media.width=b.width;media.height=b.height}}
   media.src=b.src;
   figure.append(media);feed.append(figure);
   const mini=document.createElement('button');mini.type='button';mini.setAttribute('aria-label','Перейти к кадру '+mediaIndex);
   if(b.type==='image'){const thumb=document.createElement('img');thumb.alt='';thumb.loading='lazy';thumb.decoding='async';thumb.src=b.thumb||b.src;mini.append(thumb)}else{mini.textContent='▶';mini.className='video-mini'}
   mini.addEventListener('click',()=>figure.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'}));thumbnails.append(mini);
  }
 }
 caseView.hidden=false;gallery.inert=true;caseView.setAttribute('aria-label',titleOf(p));caseView.scrollTop=0;q('.case-title').focus({preventScroll:true});
}
function closeCase(focus=true){if(caseView.hidden)return;caseView.hidden=true;feed.replaceChildren();q('.case-thumbnails').replaceChildren();activeProject=null;gallery.inert=page!=='works'||!gallery.classList.contains('shown');if(focus&&lastCard?.isConnected)lastCard.focus()}
/* The browser history is kept within the single-file portfolio, without reloads. */
const historyMarker='irina-somova-portfolio';
const caseScrollMemory=new Map();
function currentPortfolioRoute(){return {portfolio:historyMarker,page,index:activeIndex,project:activeProject?.folder||null}}
function normalizePortfolioRoute(raw){
 const idx=Number.isInteger(raw?.index)?wrap(raw.index):activeIndex;
 const project=projects.find(p=>p.folder===raw?.project);
 return {portfolio:historyMarker,page:project?'works':(['works','about'].includes(raw?.page)?raw.page:'works'),index:project?projects.indexOf(project):idx,project:project?.folder||null};
}
function syncOrbitTo(index){
 stopOrbit();orbitTarget=orbitPosition=wrap(index);syncSelection();layoutOrbit();
}
function sameRoute(a,b){return a.page===b.page&&a.project===b.project&&a.index===b.index}
function applyPortfolioRoute(route,fromHistory=false){
 route=normalizePortfolioRoute(route);
 if(sameRoute(currentPortfolioRoute(),route))return;
 const project=projects.find(p=>p.folder===route.project);
 const title=project?titleOf(project):({works:'Работы',about:'Обо мне',contacts:'Контакты'})[route.page];
 transitionTo(title,()=>{
  if(activeProject)caseScrollMemory.set(activeProject.folder,caseView.scrollTop);
  closeCase(false);syncOrbitTo(route.index);setPage(route.page);
  if(project){renderCase(project,cards[route.index]);if(fromHistory)caseView.scrollTop=caseScrollMemory.get(project.folder)||0}
  else if(route.page==='works')cards[route.index]?.focus({preventScroll:true});
 });
}
function navigatePortfolio(raw){
 if(transitioning)return;
 const next=normalizePortfolioRoute(raw),current=currentPortfolioRoute();
 if(sameRoute(current,next))return;
 try{history.replaceState(current,'');history.pushState(next,'')}catch(error){console.warn('History not available',error)}
 applyPortfolioRoute(next);
}
function flushHistoryRoute(){
 if(!pendingHistoryRoute)return;
 const route=pendingHistoryRoute;pendingHistoryRoute=null;applyPortfolioRoute(route,true);
}
window.addEventListener('popstate',e=>{
 if(e.state?.portfolio!==historyMarker)return;
 closeContacts(true);
 const route=normalizePortfolioRoute(e.state);
 if(transitioning){pendingHistoryRoute=route;return}
 // A restored history entry always opens the portfolio, even during the optional replay.
 if(playing){finish();clearTimeout(showTimer);gallery.classList.remove('no-motion');navigationLayer.classList.remove('no-motion');gallery.classList.add('shown');navigationLayer.classList.add('shown');menu.hidden=false;utilities.hidden=false;gallery.inert=false;navigationLayer.inert=false;gallery.setAttribute('aria-hidden','false');navigationLayer.setAttribute('aria-hidden','false');document.body.classList.add('gallery-active')}
 applyPortfolioRoute(route,true);
});
try{history.replaceState(currentPortfolioRoute(),'')}catch(error){console.warn('History not available',error)}
function openCase(p,card){navigatePortfolio({page:'works',index:projects.indexOf(p),project:p.folder})}
function backToWorks(){navigatePortfolio({page:'works',index:activeIndex,project:null})}
function nextCase(){
 if(!activeProject||transitioning)return;
 const i=wrap(projects.indexOf(activeProject)+1);navigatePortfolio({page:'works',index:i,project:projects[i].folder});
}
q('.case-back').addEventListener('click',backToWorks);
q('.case-next').addEventListener('click',nextCase);

window.addEventListener('resize',()=>layoutOrbit());
gallery.addEventListener('wheel',e=>{
 if(!caseView.hidden||!gallery.classList.contains('shown')||page!=='works'||transitioning)return;e.preventDefault();
 const now=performance.now(),delta0=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;
 const delta=delta0*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),abs=Math.abs(delta),dir=Math.sign(delta);
 if(!dir)return;
 const gap=now-wheelLast;wheelLast=now;
 if(gap>95||dir!==wheelDirection){wheelLocked=false;wheelAccum=0;wheelPeak=0;wheelFalling=false}
 // A new impulse may arrive before the previous trackpad tail is fully silent.
 if(wheelLocked&&now-wheelTime>145&&((wheelFalling&&abs>Math.max(14,wheelPrev*1.65,wheelPeak*.34))||(gap>62&&abs>=28&&abs>=wheelPrev*.75))){
  wheelLocked=false;wheelAccum=0;wheelPeak=0;wheelFalling=false;
 }
 if(abs<wheelPeak*.65)wheelFalling=true;
 wheelPeak=Math.max(wheelPeak,abs);wheelPrev=abs;wheelDirection=dir;
 clearTimeout(wheelIdleTimer);wheelIdleTimer=setTimeout(()=>{wheelLocked=false;wheelAccum=0;wheelPeak=0;wheelFalling=false},95);
 if(wheelLocked)return;
 wheelAccum+=delta;
 if(Math.abs(wheelAccum)>=22){wheelLocked=true;wheelTime=now;stepOrbit(wheelAccum>0?1:-1);wheelAccum=0}
},{passive:false});
orbit.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,position:orbitPosition}});
orbit.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;let delta=Math.abs(dy)>Math.abs(dx)?dy:dx;
 if(Math.abs(delta)>10&&!drag.moved){drag.moved=true;stopOrbit();drag.position=orbitPosition;orbit.setPointerCapture(e.pointerId);orbit.classList.add('dragging')}
 if(drag.moved){orbitPosition=drag.position-Math.max(-1.25,Math.min(1.25,delta/Math.max(150,innerHeight*.38)));syncSelection();layoutOrbit()}
});
function endDrag(e){
 if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y,delta=Math.abs(dy)>Math.abs(dx)?dy:dx;let moved=drag.moved,origin=drag.position;drag=null;orbit.classList.remove('dragging');
 if(moved){suppressClick=performance.now()+350;orbitTarget=Math.round(origin)+(Math.abs(delta)>40?(delta<0?1:-1):0);animateOrbit()}
 if(orbit.hasPointerCapture(e.pointerId))orbit.releasePointerCapture(e.pointerId)
}
orbit.addEventListener('pointerup',endDrag);orbit.addEventListener('pointercancel',()=>{drag=null;orbit.classList.remove('dragging');orbitTarget=Math.round(orbitPosition);animateOrbit()});
document.addEventListener('keydown',e=>{if(contactsDialog.open)return;if(caseView.hidden){if(page!=='works'||transitioning||!gallery.classList.contains('shown'))return;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();stepOrbit(1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();stepOrbit(-1)}return}if(e.key==='Escape')backToWorks()});
renderGallery();

function alignIntroName(){
 const title=document.querySelector('main h1'),marker=document.querySelector('.baseline-marker');
 if(!title||!marker)return;
 title.style.transform='none';
 const style=getComputedStyle(title);
 const measure=document.createElement('canvas').getContext('2d');
 if(!measure)return;
 measure.font=style.fontWeight+' '+style.fontSize+' Unbounded';
 const glyphBottom=marker.getBoundingClientRect().top+measure.measureText('Somova').actualBoundingBoxDescent;
 const h=window.innerHeight;
 const figure=matchMedia('(max-width:600px)').matches?Math.max(190,Math.min(h*.33,280)):Math.max(195,Math.min(h*.43,350));
 const ground=h*.5+figure*.467;
 if(Number.isFinite(glyphBottom))title.style.transform='translateY('+(ground-glyphBottom)+'px)';
}
if(document.fonts?.ready)document.fonts.ready.then(alignIntroName);
window.addEventListener('resize',alignIntroName);

const canvas=document.querySelector('.walker canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true});
const SIZE=480;
const seen=new Uint8Array(SIZE*SIZE),queue=new Int32Array(SIZE*SIZE);
function knockOut(frame){
 const d=frame.data, n=SIZE*SIZE;
 seen.fill(0);let head=0,tail=0;
 function add(i){if(seen[i])return;seen[i]=1;const j=i*4;
 if(Math.min(d[j],d[j+1],d[j+2])>=235){seen[i]=2;queue[tail++]=i;}}
 for(let x=0;x<SIZE;x++){add(x);add(n-SIZE+x)}
 for(let y=1;y<SIZE-1;y++){add(y*SIZE);add(y*SIZE+SIZE-1)}
 while(head<tail){const p=queue[head++],x=p%SIZE;
 if(x>0)add(p-1);if(x<SIZE-1)add(p+1);if(p>=SIZE)add(p-SIZE);if(p<n-SIZE)add(p+SIZE)}
 // Interior near-white colors remain opaque, including shirt and face.
 for(let i=0;i<n;i++){
 let j=i*4;
 if(seen[i]===2){d[j+3]=0;continue}
 if(seen[i]===1){const v=Math.min(d[j],d[j+1],d[j+2]);
 if(v>160){d[j+3]=Math.round(255*Math.min(1,(235-v)/75));d[j]=d[j+1]=d[j+2]=Math.min(170,v);}}
 }
 return frame;
}

let introClock=0,paceFrame=null,stepIndex=0;
const introDuration=6436;
const stepTimes=[.50,1.17,1.92,2.58,3.25,3.92,4.58,5.25];
function paceIntro(token){
 if(token!==run||!playing)return;
 const t=Math.max(0,Math.min(1,(performance.now()-introClock)/introDuration));
 const x=Math.max(0,Math.min(1,(t-.66)/.34));
 video.playbackRate=1-.46*Math.sin(Math.PI*t)**2+.65*x*x*(3-2*x);
 // Trigger the original foley directly from the video timeline.
 while(stepIndex<stepTimes.length&&video.currentTime>=stepTimes[stepIndex]){
  if(video.currentTime-stepTimes[stepIndex]<.16)footstep(stepIndex);
  stepIndex++;
 }
 if(t<1)paceFrame=requestAnimationFrame(()=>paceIntro(token));
}
function drawFrame(token){
 if(token!==run || !playing)return;
 if(video.readyState>=2){
   try {
     ctx.drawImage(video,0,0,SIZE,SIZE);
     const frame=knockOut(ctx.getImageData(0,0,SIZE,SIZE));
     ctx.putImageData(frame,0,0);
   }catch(error){finish();return}
 }
 frameRequest=video.requestVideoFrameCallback ? video.requestVideoFrameCallback(()=>drawFrame(token)) : requestAnimationFrame(()=>drawFrame(token));
}
function stopFrames(){
 if(frameRequest!==null){
   if(video.cancelVideoFrameCallback)video.cancelVideoFrameCallback(frameRequest);
   else cancelAnimationFrame(frameRequest);
 }
 frameRequest=null;
}

function finish(){
 run++;clearTimeout(timer);stopFrames();if(paceFrame!==null)cancelAnimationFrame(paceFrame);paceFrame=null;playing=false;video.pause();video.playbackRate=1;introAudio.hidden=true;intro.hidden=true;mover.classList.remove('running');document.body.classList.remove('playing');button.textContent='повторить заставку';showGallery();
}
async function start(){
 if(motion.matches){finish();return}
 hideGallery();let token=++run;clearTimeout(timer);stopFrames();ctx.clearRect(0,0,SIZE,SIZE);playing=true;introAudio.hidden=false;stepIndex=0;intro.hidden=false;mover.classList.remove('running');document.body.classList.add('playing');button.textContent='пропустить';
 video.currentTime=0;video.playbackRate=1;
 // Begin motion only after the video starts, with a timeout for disabled media playback.
 try{await Promise.race([video.play(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('timeout')),5000))]);}catch{if(token===run)finish();return;}
 if(token!==run)return;
 drawFrame(token);
 void mover.offsetWidth;
 mover.classList.add('running');introClock=performance.now();paceIntro(token);
 timer=setTimeout(()=>{if(token===run)finish()},introDuration+190);
}
mover.addEventListener('animationend',e=>{if(e.animationName==='push'&&playing)finish()});
button.addEventListener('click',()=>playing?finish():start());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&playing)finish()});
motion.addEventListener('change',()=>{if(motion.matches)finish()});
/* Russian typography: keep prepositions and short conjunctions with the next word. */
const unbreakableRussian=/(?<![\p{L}\p{N}\p{M}_-])(в|во|к|ко|с|со|у|о|об|обо|от|ото|до|за|из|изо|на|над|под|подо|по|при|про|без|для|через|перед|после|между|около|вокруг|возле|кроме|среди|внутри|вне|вдоль|ради|против|вместо|и|а|но|или|не|ни)[ \t]+(?=[\p{L}\p{N}«„"(])/giu;
function protectRussianText(value){return value.replace(unbreakableRussian,'$1\u00a0')}
function formatTextNode(node){
 if(!node.parentElement||node.parentElement.closest('script,style,noscript,template,textarea,pre,code'))return;
 const prev=node.nodeValue;
 if(!prev||!/[А-Яа-яЁё]/.test(prev))return;
 const next=protectRussianText(prev);
 if(next!==prev)node.nodeValue=next;
}
function formatRussianTree(root){
 if(root.nodeType===Node.TEXT_NODE){formatTextNode(root);return}
 if(root.nodeType!==Node.ELEMENT_NODE||root.matches('script,style,noscript,template,textarea,pre,code'))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
  acceptNode(node){
   if(node.nodeType===Node.TEXT_NODE)return NodeFilter.FILTER_ACCEPT;
   if(node.matches('script,style,noscript,template,textarea,pre,code'))return NodeFilter.FILTER_REJECT;
   return NodeFilter.FILTER_SKIP;
  }
 });
 for(let node=walker.nextNode();node;node=walker.nextNode())formatTextNode(node);
}
formatRussianTree(document.body);
const russianTypographyObserver=new MutationObserver(records=>{
 for(const record of records){
  if(record.type==='characterData'){formatTextNode(record.target);continue}
  for(const node of record.addedNodes)formatRussianTree(node);
 }
});
russianTypographyObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
if(!motion.matches)start();else finish();
