/**
 * Created by cmorton on 12/14/15.
 */
'use strict';
import $log from 'hlog';

const TC = new WeakMap();
class TraceableConfigurationDomain {
    constructor(){
        TC.set(this,{});

        this.dateInspectedAsDate = null;
    }

    /* MUST BE JSON/OBJECT */
    addTcData(tcData){
        TC.set(this,angular.merge(TC.get(this),tcData));

        if(this.dateInspected){
            $log.info('dateINspected set on tcDomain');
            this.dateInspectedAsDate = new Date(this.dateInspected);
        }

        this.dumpToLog();
    }

    getTcData(){
        return TC.get(this);
    }

    get factoryCode(){
        return this.getTcData()['factoryCode'];
    }

    get ipsn(){
        return this.getTcData()['ipsn'];
    }

    get ipsnStatus(){
        return this.getTcData()['ipsnStatus'];
    }

    get inspStatus(){
        return this.getTcData()['inspStatus'];
    }

    get lotQty(){
        return this.getTcData()['lotQty'];
    }

    get partNumber(){
        return this.getTcData()['partNumber'];
    }

    get partDescription(){
        return this.getTcData()['partDesc'];
    }

    get stepOrder(){
        return this.getTcData()['stepOrder'];
    }

    get operationCode(){
        return this.getTcData()['operationCode'];
    }

    get commRefNumber(){
        return this.getTcData()['commRefNum'];
    }

    get partCriticalityCode(){
        return this.getTcData()['partCriticalityCode'];
    }

    get location(){
        return this.getTcData()['location'];
    }

    get warehouse(){
        return this.getTcData()['warehouse'];
    }

    get programCode(){
        return this.getTcData()['programCode'];
    }

    get workOrder(){
        return this.getTcData()['orderNum'];
    }

    get hostOrderNumber(){
        return this.getTcData()['hostOrderNumber'];
    }

    get drawingRev(){
        return this.getTcData()['drawingRev'];
    }

    get typeCode(){
        return this.getTcData()['typeCode'];
    }

    get dateInspected(){
        return this.getTcData()['dateInsp'];
    }

    get startedBy(){
        return this.getTcData()['startedBy'];
    }

    get factoryCode(){
        return this.getTcData()['factoryCode'];
    }

    get reinspect(){
        return this.getTcData()['reinspect'];
    }

    get qtyMrb(){
        return this.getTcData()['qtyMrb'];
    }

    get qtyAccepted(){
        return this.getTcData()['qtyAccepted'];
    }

    get openQty(){
        return this.lotQty - (this.qtyAccepted + this.qtyMrb);
    }

    get serialList(){
        return this.getTcData()['serialList'];
    }

    isTcClosed(){
        return angular.isEqual(this.ipsnStatus,'C');
    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('tcDomain ',TC.get(this));
    }
    static factory () {
        return new TraceableConfigurationDomain();
    }
}

export default TraceableConfigurationDomain;
