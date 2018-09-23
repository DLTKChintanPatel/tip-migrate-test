// LINT_TAG BC2937F243121C8F2C254149EBC45460EE809BAD968463CFDF9538A75F48CF41
'use strict';

import template from './programToProjectRelationProjectCode.html!text';
import controller from './programToProjectRelationProjectCode.controller';

let programToProjectRelationProjectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationProjectCodeComponent;