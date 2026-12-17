/* Shop filters */
const F={
 all:{t:'All products',f:p=>true},
 red:{t:'Red wine',f:p=>p.tags.includes('red')},
 white:{t:'White and rosé',f:p=>p.tags.includes('white')},
 sweet:{t:'Sweet wines',f:p=>p.tags.includes('sweet')},
 dry:{t:'Dry wines',f:p=>p.tags.includes('dry')},
 fortified:{t:'Fortified',f:p=>p.tags.includes('fortified')},
 miniatures:{t:'Miniatures',f:p=>p.tags.includes('mini')},
 gifts:{t:'Gifts and cases',f:p=>p.tags.includes('gift')},
 water:{t:'Mineral water',f:p=>p.tags.includes('water')},
 sparkling:{t:'Sparkling water',f:p=>p.tags.includes('spark')},
 mbuyu:{t:'Mbuyu collection',f:p=>p.coll==='mbuyu'},
 kilele:{t:'Kilele collection',f:p=>p.coll==='kilele'},
 kanga:{t:'Kanga collection',f:p=>p.coll==='kanga'},
 shaba:{t:'Shaba collection',f:p=>p.coll==='shaba'},
 concept:{t:'Concept designs',f:p=>p.tags.includes('concept')}
};
