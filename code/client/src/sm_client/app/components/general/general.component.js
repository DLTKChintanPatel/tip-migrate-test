// LINT_TAG 901754D25DA8EA779F0342434375CDEBCAB90939D8ADBEC1B6DA672123A55F58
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
