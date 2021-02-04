// LINT_TAG 5F17868CB80152B8995BD4E448EE692EE35B6DE8A36C8826E3B34591E8A8E9C2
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

        // if (!this.$state.previousState.name.includes("app.codemaintenance.assetfamily")) {
        //     this.queryData(0);
        // }
        //Not consistant with application to have a query ran before they ran one.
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
                    this.domain.originalGridData = data.gtToolFamilyResponseList;
                    for (let item of this.domain.originalGridData) {
                        item.dateModified = this.frmtDateToDate(item.dateModified);
                        item.gtCronRunDate = this.frmtDateToDate(item.gtCronRunDate);
                    }
                    this.domain.currentRecordIndex = 0;
                    if (this.domain.originalGridData.length > 0) {
                        this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                        this.domain.headerAssetFamily = this.domain.originalGridData[0].toolFamily;
                        this.domain.headerAssetFamilyDesc = this.domain.originalGridData[0].toolFamilyDesc;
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
