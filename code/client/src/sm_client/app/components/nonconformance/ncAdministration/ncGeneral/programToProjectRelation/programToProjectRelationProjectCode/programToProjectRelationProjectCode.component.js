// LINT_TAG 6F8DEC09FBE9E211B1AA97DCB7C5D914452FBF62701620A39441078161BA041D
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