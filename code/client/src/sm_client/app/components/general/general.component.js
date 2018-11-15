// LINT_TAG A6944877B31199A192CBC37D911AF662A7974F22009EC45A9C6F0A58312B4724
'use strict';
import template from './general.html!text';
import controller from './general.controller';

let generalComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default generalComponent;
