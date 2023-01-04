// LINT_TAG F62DDBB718F966229C6AF2C097107F3433CD91F0EC912BF956F5E62FB6AF85D
'use strict';

import template from './locationCodeBinLocation.html-modified.js';
import controller from './locationCodeBinLocation.controller';

let locationCodeBinLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeBinLocationComponent;
