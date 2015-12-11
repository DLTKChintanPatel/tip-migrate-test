"use strict";
import $log from "hlog";
import lodash from "lodash";

class NcListService {

    constructor($q, dataService) {
        this.$q = $q;
        this.dataservice = dataService;
        this.name = "ncListService";

        this.activate();
    }
    getData(user) {
        return this.dataservice.getNonconformanceList(user)
            .then(function(data) {
                const message = data.message;
                const nonconformanceList = data.nonconformanceList;
                const dataMapper = function(obj) {
                    //Column Caption	Data Type	Query mapping
                    //Serial Number	    String	    sn
                    //NC Number	        String	    Ncnumber
                    //Status	        String	    ncStatus
                    //Step Order	    Integer	    stepOrder
                    //Operation	        String	    operationCode
                    //Sub Step Order	Integer	    stepOrderSub
                    //Date Started	    Date without timestamp	ncDateCreat
                    //Started By	    String	ncInspector
                    //Date Completed	Date without timestamp	ncDateCls
                    //Completed By	    String	whoModified


                    return {
                        "SerialNumber": obj.sn,
                        "NCNumber": obj.ncnumber,
                        "Operation": obj.operationCode,
                        "StepOrder": obj.stepOrder,
                        "SubStepOrder": null,
                        "DateStarted": obj.ncDateCreat,
                        "StartedBy": obj.ncInspector,
                        "DateCompleted": obj.ncDateCls,
                        "CompletedBy": obj.whoModified,
                        "PartNumber": obj.ncPn,
                        "PartDescription": obj.partDesc
                    };
                };
                const result = lodash.map(nonconformanceList, dataMapper);
                return result;
            });
    }
    activate() {
        $log.info("NcListService::activate");
    }
    static factory($q, dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcListService($q, dataService);
    }
}

NcListService.factory.$inject = ["$q", "dataService"];
export default NcListService;
