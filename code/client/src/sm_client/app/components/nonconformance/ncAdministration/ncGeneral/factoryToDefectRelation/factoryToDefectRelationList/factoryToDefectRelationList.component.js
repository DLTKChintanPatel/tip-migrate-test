// LINT_TAG F576FF76E4C27DCD51D5F79A017F8D29AF3B96345F3EECE8AC6A48FEECBDA9D7
'use strict';

import template from './factoryToDefectRelationList.html!text';
import controller from './factoryToDefectRelationList.controller';

let factoryToDefectRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDefectRelationListComponent;