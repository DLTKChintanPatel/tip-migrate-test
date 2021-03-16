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
        this.operatorData = {};
        this.clear ();
    }

    clear() {
        SFEDASH.set( this, {} );
        this.operatorData = {};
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

    setOperatorRecord ( operatorRecord ) {
        this.operatorData.operatorRecord = operatorRecord;
    }

    getOperatorRecord () {
        return this.operatorData.operatorRecord;
    }

    setOperatorData ( result ) {
        this.operatorData = result;
    }

    getOperatorData () {
        return this.operatorData;
    }

    static factory () {
        return new SfeDashboardDomain();
    }
}
export default SfeDashboardDomain;
