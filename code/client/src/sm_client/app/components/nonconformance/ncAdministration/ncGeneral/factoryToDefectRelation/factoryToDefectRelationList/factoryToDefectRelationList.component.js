// LINT_TAG BEE58AFB363E66498268F5418A111B7CFE7E204CD926CD0143B0183B489F4088
'use strict';

import template from './factoryToDefectRelationList.html-modified.js';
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