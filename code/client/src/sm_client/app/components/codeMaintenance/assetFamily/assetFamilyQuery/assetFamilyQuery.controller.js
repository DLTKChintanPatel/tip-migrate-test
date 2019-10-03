// LINT_TAG 212CEAD9F274AD30593319747445458C2DD5565AD05549AE1273A17A7E86A5A4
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
                            return row;
                        });
                    }
                    this.domain.originalGridData = modifiedData;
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
                    if (opt) this.$state.go('app.codemaintenance.assetfamily.assetfamilylist');
                }
            });
    }
}

export default AssetFamilyQueryController;
