// LINT_TAG A799854FBE29C50B75F909109B0C29DB20B5A24F1BC0340480E460AC6DB2F513
'use strict';

import template from './factoryToDispositionRelationList.html!text';
import controller from './factoryToDispositionRelationList.controller';

let factoryToDispositionRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationListComponent;