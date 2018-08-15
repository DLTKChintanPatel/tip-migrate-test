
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
