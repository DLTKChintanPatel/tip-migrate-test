
import $log from 'hlog';

const TR = new WeakMap();

class TransferDomain {
    constructor() {
        TR.set(this, {});
        //this.searchDetails ={};
        console.log("Domain");
        this.clicked = false;
    }

    get queryData(){
        return WO.get(this);
    }

    static factory () {
        return new TransferDomain();
    }
    
}

export default TransferDomain
