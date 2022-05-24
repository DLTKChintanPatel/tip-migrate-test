// LINT_TAG E3C2F4E84433ADDF494C5AA97D642F73A3190002D368BE9F8F0755558D1A3C3D
'use strict';

import template from './caVoidForm.html-modified.js';
import controller from './caVoidForm.controller';

let caVoidFormComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default caVoidFormComponent;