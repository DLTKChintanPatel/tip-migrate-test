// LINT_TAG 47BD2F1A18E4F1E7DBBFB18FB0E8756720106FD06CAD4AB745C639D6C4B4BBDF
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