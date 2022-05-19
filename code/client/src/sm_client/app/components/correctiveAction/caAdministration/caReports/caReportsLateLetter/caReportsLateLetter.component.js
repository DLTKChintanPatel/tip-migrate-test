// LINT_TAG 5C37BE6B44A8B5A8CE576EB9B85A825322705B4B4F7DB8027B0A88DA121C7344
'use strict';

import template from './caReportsLateLetter.html-modified.js';
import controller from './caReportsLateLetter.controller';

let caReportsLateLetterComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caReportsLateLetterComponent;
