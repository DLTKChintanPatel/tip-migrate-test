// LINT_TAG 5D0D4CED25EFD1DF5848912AF2AE0984C133EF78B1FAF817B4E18228E0478A0E
'use strict';
import $log from 'hlog';
import caEscalationController from '../caEscalation.controller';
import { openCorrectiveActionFindForm } from '../../../../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
const TYPE_DESCRIPTION_SEPARATOR = " - ";

class caEscalationQueryController extends caEscalationController {
    constructor(caEscalationQueryService, dataService, $state, caescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('caEscalationQuery', dataService, caescalationdomain, caEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = caescalationdomain;
        this.caEscalationQueryService = caEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        this.caNumberMRUValues = this.dataService.getMRUList("caNumberMRU");
        $scope.$on('tip:logout', () => {
            $log.info("caEscalationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.activate();
    }

    activate() {
        this.getCaTypeList();
    }

    getCaTypeList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getCaTypeCurrentList(request)
            .then(data => {
                $log.info('Received: ', data.data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.caTypeList = data.data.caTypeList ? data.data.caTypeList : [];
                    this.caTypeList.forEach(caType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(caType.typeDesc)) {
                            caType.fullDesc = caType.type + TYPE_DESCRIPTION_SEPARATOR + caType.typeDesc;
                        } else {
                            caType.fullDesc = caType.type;
                        }
                    });
                }
            });
    }

    queryCa() {
        if (this.queryData.selectedStatus) {
            if (this.queryData.canumber) {
                this.dataService.addMRUEntry('caNumberMRU', this.queryData.canumber);
            }
            this.domain.queriedData = this.queryData;
            let params = {
                "selectedCaType":      this.queryData.caType ? this.queryData.caType : null,
                "canumber":            this.queryData.canumber ? this.queryData.canumber : null,
                "nextEscDate":         this.queryData.nextEscDate ? this.dateToFrmtDate(this.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedNcStatus":    this.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.dataService.getCaListForEsca(params)
                .then(data => {
                    $log.info('CaList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#caEscalationQueryWarningModal').modal('show');
                    } else {
                        this.domain.EscalationList = data.data.caList;
                        this.domain.selectedEscalation = null;
                        this.navigateToListTab();
                    }
                });
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#caEscalationQueryWarningModal').modal('show');
        }
    }

    navigateToListTab() {
        this.$state.go('app.caescalation.caescalationlist');
    }

    //Find Form Start
    handleCaSearch () {
        angular.element( '#correctiveActionQuery' ).modal( 'show' );
        if ( this.queryData.ncType ) {
            openCorrectiveActionFindForm( this, 'CA', this.queryData.ncType );
        } else {
            openCorrectiveActionFindForm( this, 'CA', null );
        }
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.canumber) {
            this.queryData.canumber = row.canumber;
            angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        }
    }

    //Find Form End

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.queryData.selectedStatus = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    clearQueryData() {
        this.queryData = [];
        this.allOpenStatusSelected = false;
        this.selectAllOpenStatus();
    }
}

export default caEscalationQueryController;