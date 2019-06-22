// LINT_TAG 1206173D8B885C68F781DC142957A0325DF1E533EFCC1405E0EBE053230A6B7

import $log from 'hlog';

const DASH = new WeakMap();

class DashboardDomain {
    constructor() {
        DASH.set(this, {});
        //this.searchDetails ={};
        console.log("Domain");
        this.clicked = false;
        this.allowDashboardConfig = false;
    }

    setCleanStorage(){
        console.log("Deleted.....");
        DASH.set(this,{});
    }

    setFlag(){
        this.clicked = true;
        concole.log(this.clicked,"setFlag");

    }

    get isClicked(){
        return this.clicked;
    }

    setStoreData(data) {
        DASH.set(this, data);
        //this.setCleanStorage1();
        //console.log(!(WO.get(this)));
    }

    get queryData(){

        return DASH.get(this);
    }

    static factory () {
        return new DashboardDomain();
    }
}

export default DashboardDomain;
