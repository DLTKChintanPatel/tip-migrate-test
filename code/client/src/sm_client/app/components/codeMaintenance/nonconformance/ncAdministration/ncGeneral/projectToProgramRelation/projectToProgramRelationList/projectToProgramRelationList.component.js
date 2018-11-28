// LINT_TAG 5E1CCEB1D5E117DF8B46FDA75E14EB71C97FBF39CEB44E811FD4F195DF9259CD
'use strict';

import template from './projectToProgramRelationList.html!text';
import controller from './projectToProgramRelationList.controller';

let projectToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToProgramRelationListComponent;