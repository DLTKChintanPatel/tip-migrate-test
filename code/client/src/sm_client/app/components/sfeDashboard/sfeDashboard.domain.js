'use strict';

import $log from 'hlog';

const SFEDASH = new WeakMap();

class SfeDashboardDomain {
    constructor() {
        SFEDASH.set(this, {});
        //this.searchDetails ={};
        console.log("Domain");
        this.clicked = false;
        this.allowDashboardConfig = false;
    }

    setCleanStorage(){
        console.log("Deleted.....");
        SFEDASH.set(this,{});
    }

    setFlag(){
        this.clicked = true;
        concole.log(this.clicked,"setFlag");

    }

    get isClicked(){
        return this.clicked;
    }

    setStoreData(data) {
        SFEDASH.set(this, data);
        //this.setCleanStorage1();
        //console.log(!(WO.get(this)));
    }

    get queryData(){

        return SFEDASH.get(this);
    }

    static factory () {
        return new SfeDashboardDomain();
    }
}

export default SfeDashboardDomain;
