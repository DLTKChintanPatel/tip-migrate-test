'use strict';
import $log from 'hlog';

class IpCommonCriteriaDomain {
    constructor(){
        this.memoMap = new Map();
        this.commonCriteriaList = [];
        this.oldCommonCriteriaList = [];
        this.deletedCommonCriteriaList = [];
        this.commonCriteriaIndex = 0;
        this.currentCommonCriterion = {};
        this.editAccess = false;
        this.viewAccess = false;
        this.changeMade = false;
    }

    clear() {
        this.memoMap.clear();
        this.commonCriteriaList.splice(0, this.commonCriteriaList.length);
        this.oldCommonCriteriaList.splice(0, this.oldCommonCriteriaList.length);
        this.deletedCommonCriteriaList.splice(0, this.deletedCommonCriteriaList.length);
        this.commonCriteriaIndex = 0;
        this.currentCommonCriterion = {};
        this.editAccess = false;
        this.viewAccess = false;
        this.changeMade = false;
    }

    getMemoText(keyString){
        if (this.memoMap.has(keyString)) {
            return this.memoMap.get(keyString)
        } else {
            return null
        }
    }

    setMemoText(keyString, keyValue){
        this.memoMap.set(keyString, keyValue)
    }

    clearMemoText() {
        this.memoMap.clear();
    }

    static factory () {
        return new IpCommonCriteriaDomain();
    }
}

export default IpCommonCriteriaDomain;