const manifest = {
    containerId: 1,
    destination: "Monterey, California, USA",
    weight: 831,
    unit: "lb",
    hazmat: false

};

// function one normalizeUnits

function normalizeUnits(manifest){
    let newManifest = {...manifest};
    if(newManifest.unit === "lb"){
        newManifest.weight *= 0.45 ;
        newManifest.unit = "kg" ;
    }
    return newManifest;
}

// validateManifest 

function validateManifest (manifest){
    let newManifest = {} ;
    // first check for missing prop 
    if(!Object.hasOwn(manifest,containerId)) {
        newManifest.containerId = "Missing" ;
    }else {
        if(typeof (manifest.containerId) !== "number" || manifest.containerId <= 0) newManifest.containerId = "Invalid";
    }

    if(!Object.hasOwn(manifest,destination)) {
        newManifest.destination = "Missing" ;
    }else {
        if(typeof (manifest.destination) !== "string" || manifest.destination.trim() ==="") newManifest.destination = "Invalid";
    }


    if(!Object.hasOwn(manifest,"weight")){
        newManifest.weight = "Missing" ;
    }else {
        if(typeof(manifest.weight) !== "number" || manifest.weight <= 0 ) newManifest.weight = "Invalid";
    } 

    if(!Object.hasOwn(manifest,"unit")){
        newManifest.unit = "Missing" ;
    }else {
        if(manifest.unit !== "kg" && manifest.unit !== "lb") newManifest.unit = "Invalid";
    }

    if(!Object.hasOwn(manifest,hazmat)){
        newManifest.hazmat = "Missing" ;
    }else {
        if(typeof(manifest.hazmat) !== "boolean") newManifest.hazmat = "Invalid";
    }

    return newManifest ;


}

// still need to complete 