'use strict';
import template from './auditProcess.html!text';

let auditProcessComponent = function(){
	return {
		template,
		restrict: 'E',
		scope: {}
	};
};

export default auditProcessComponent;
