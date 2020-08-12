// LINT_TAG E904BCFA550451777423EAB0586D2154795894515315881312ADEBDBC18BC42D
'use strict';

import $log from 'hlog';
import AssetFamilyController from '../assetFamily.controller';

class AssetFamilyQueryController extends AssetFamilyController {
    constructor(assetFamilyQueryService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("assetFamilyQuery", assetFamilyQueryService, dataService, $state, assetFamilyDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.assetFamilyQueryService = assetFamilyQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;

        $scope.$on('LANGUAGE_READY', function() {
            self.vari = self.dataService.returnLanguage();
        } );

        if (!this.$state.previousState.name.includes("app.codemaintenance.assetfamily")) {
            this.queryData(0);
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            "active": true
        };
    }

    queryData(opt = 1) {
        $log.info('queryData');
        let params = {
            "toolFamily":     this.domain.queryData.assetFamily,
            "toolFamilyDesc": this.domain.queryData.assetFamilyDesc,
            "status":         this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
        };
        this.assetFamilyQueryService.getAssetFamilyList(params)
            .then(data => {
                $log.info('assetFamilyList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData;
                    if (data.gtToolFamilyResponseList != null) {
                        modifiedData = data.gtToolFamilyResponseList.map(row => {
                            row.dateModifiedValue = this.dateToFrmtDateDetailed(row.dateModified);
                            row.gtCronRunDateValue = this.dateToFrmtDateDetailed(row.gtCronRunDate);
                            return row;
                        });
                    }
                    this.domain.originalGridData = modifiedData;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = 0;
                    if (modifiedData.length > 0) {
                        this.domain.currentSelectedRecord = modifiedData[0];
                        this.domain.headerAssetFamily = modifiedData[0].toolFamily;
                        this.domain.headerAssetFamilyDesc = modifiedData[0].toolFamilyDesc;
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.headerAssetFamily = null;
                        this.domain.headerAssetFamilyDesc = null;
                    }
                    this.changeMovementFlags();
                    if (opt) this.$state.go('app.codemaintenance.assetfamily.assetfamilylist');
                }
            });
    }
}

export default AssetFamilyQueryController;
