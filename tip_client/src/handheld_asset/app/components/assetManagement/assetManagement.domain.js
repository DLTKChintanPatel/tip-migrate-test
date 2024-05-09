'use strict';
import $log from 'src/client/hiram-logger.js';

const ASSETS = new WeakMap();
class AssetManagementDomain {
    constructor(){
        ASSETS.set(this,{});
    }

    addAssetData(assetData){
        ASSETS.set(this,angular.merge(ASSETS.get(this),tcData));

        this.dumpToLog();
    }

    getAssetData(){
        return ASSETS.get(this);
    }

    get ipsn(){
        return this.getAssetData()['ipsn'];
    }

    get stepOrder(){
        return this.getAssetData()['stepOrder'];
    }

    get operationCode(){
        return this.getAssetData()['operationCode'];
    }

    get location(){
        return this.getAssetData()['location'];
    }

    get workOrder(){
        return this.getAssetData()['orderNum'];
    }

    dumpToLog(){

        $log.info('assetManagementDomain ', ASSETS.get(this));
    }

    static factory () {
        return new AssetManagementDomain();
    }
}

export default AssetManagementDomain;
