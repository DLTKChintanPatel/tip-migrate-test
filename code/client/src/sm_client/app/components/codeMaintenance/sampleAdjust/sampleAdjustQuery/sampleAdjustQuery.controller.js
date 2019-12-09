// LINT_TAG CD073586A6469F1F83591C238751C0570E24EE57E57AF756AC9A68E00860F867
'use strict';
import $log from 'hlog';
import SampleAdjustController from '../sampleAdjust.controller';

class SampleAdjustQueryController extends SampleAdjustController {
    constructor(sampleAdjustQueryService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super("sampleAdjustQuery", sampleAdjustQueryService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.sampleAdjustQueryService = sampleAdjustQueryService;

        this.typeOptions = [ "AUTO", "Z1.4", "1916" ];

        this.clearQuery();
        let accessLevel = 'N';
        if (this.userData && this.userData.menuAccessMap.MDfrmAdjustLevel953) {
            accessLevel = this.userData.menuAccessMap.MDfrmAdjustLevel953.accessType;
        } else {
            //shouldn't be here...
            this.$state.go( 'error', { "data": "No Access" } );
        }
        this.domain.viewOnly = accessLevel == 'E' ? false : true;

        this.activate();
    }

    activate() {
        super.activate();
    }

    clearQuery() {
        $log.info("clearQuery");
        this.qData = {
            "sampleType":   "AUTO",
            "businessUnit": this.userData.businessUnit
        };
        this.domain.sampleType = "";
    }

    queryData() {
        $log.info("queryData");
        this.domain.sampleType = this.qData.sampleType;
        this.domain.query = this.qData;

        this.sampleAdjustQueryService.getSampleAdjustList(this.qData).then( data => {
            $log.info("queryData results: ", data);
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.autoLevelListData = data.autoLevelList;
                if (data.autoLevelList && data.autoLevelList.length > 0) {
                    this.domain.currentRecord = this.domain.autoLevelListData[0];
                    this.domain.currentRecordIndex = 0;
                }
                this.$state.go('app.codemaintenance.sampleadjust.sampleadjustlist');
            }
        });
    }
}

export default SampleAdjustQueryController;
