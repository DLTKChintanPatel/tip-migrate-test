// LINT_TAG E8582C4BCC7F1BE443FBB54F09EC71F11769542EE8C2937468B326458FD5B111
'use strict';

import template from './gtCertificationLetter.html-modified.js';
import controller from './gtCertificationLetter.controller';

let gtCertificationLetterComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtCertificationLetterComponent;