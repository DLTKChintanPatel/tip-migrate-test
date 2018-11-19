// LINT_TAG 29880F2CE19A9C29C624B6938396DE89C0BA5A1C4A0D29497A23BCAD79B4B2A5
'use strict';

import template from './caReportsLateLetter.html!text';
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
