// LINT_TAG 48A79BFCD00C8C1A55851A9F22EBBFDB5EFF70733B0DDF826292D4726B692CAC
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