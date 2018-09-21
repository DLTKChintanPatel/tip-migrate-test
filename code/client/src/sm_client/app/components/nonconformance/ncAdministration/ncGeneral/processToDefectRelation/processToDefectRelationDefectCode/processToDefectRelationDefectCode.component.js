// LINT_TAG 5450CBC80F091BF08D0C14859D61228BF6B5B6C851A836239F47E19FE7E63FCC
'use strict';

import template from './processToDefectRelationDefectCode.html!text';
import controller from './processToDefectRelationDefectCode.controller';

let processToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationDefectCodeComponent;