// LINT_TAG 136BCA45E7356151EF7DF17251F3DD31EB1059D5F0EA4E3F2FD30A319BB4FA32
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class TraceableBOMController extends ComponentController {
	constructor ( name, traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super(name, dataService, $state, $q, $scope);
        const self = this;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOM tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        this.initAttachmentBars();
    }

	initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
    }
    
    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }
}


export default TraceableBOMController;
