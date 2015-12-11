'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcReassignController extends NonConformanceController{
    constructor(ncReassignService, dataService, $state, $q) {
        super('ncReassign',dataService, $state, $q);

        //from view
        this.email = '';
        this.lastName = '';
        this.firstName = '';
        this.department = '';
        this.inputLoginId = '';
        this.inputApprovalGroup = '';
        this.inputApprovalGroupDescription = '';
        this.searchContent="person";
        this.currentlyAssignedTo=super.getUser().getLoginId();
        this.approvalGroupGridConfiguration = {};
        this.personGridConfiguration = {};
        this.results = [];

        this.dataSource = {
            store: {
                type: 'array',
                data: this.results
            }
        }

        this.ncReassignService = ncReassignService;
        this.queryListTabActive=true;
        this.resultListTabActive=false;

        this.activate();
    }

    activate() {
        this.personGridConfiguration = this.ncReassignService.resultGridConfiguration;
        this.approvalGroupGridConfiguration = this.ncReassignService.approvalGridConfiguration;
    }

    isPerson(){
        return angular.equals(this.searchContent,'person');
    }


    onClickQueryOk() {
        $log.info('onClickQueryOk()');

        let queryData = {
            approvalGroup: this.inputApprovalGroup,
            description: this.inputApprovalGroupDescription,
            loginId: this.inputLoginId,
            firstName: this.firstName,
            lastName: this.lastName,
            department: this.department,
            email: this.email,
            businessUnit: super.getUser().getBusinessUnit(),
            searchItem: (this.isPerson() ? 0 : 1)
        };

        this.ncReassignService.getData(queryData).then(result => {
            $log.info('ncReassign data sourc eresult ',result);
            this.results = result;
        });

        this.resultListTabActive=true;
    }

    onClickQueryCancel(){
        $log.info('onClickQueryCancel()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListOk() {
        $log.info('onClickResultListOk()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListCancel(){
        $log.info('onClickResultListCancel()');
        this.queryListTabActive=true;
    }

    onClickSearchOnPerson(){
        $log.info('onClickSearchOnPerson()');
        this.dataSource = [];
    }

    onClickSearchOnGroup(){
        $log.info('onClickSearchOnGroup()');
        this.dataSource = [];
    }

}


export default NcReassignController;
