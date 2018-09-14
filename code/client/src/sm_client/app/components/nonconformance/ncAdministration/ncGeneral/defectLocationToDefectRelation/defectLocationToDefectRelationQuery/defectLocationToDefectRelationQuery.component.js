// LINT_TAG 65594A7CBC4E30674FF4097299DC66C6DD8A1E99E08FB9079A8AC8B13D32FC5D
'use strict';

import template from './defectLocationToDefectRelationQuery.html!text';
import controller from './defectLocationToDefectRelationQuery.controller';

let defectLocationToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationQueryComponent;