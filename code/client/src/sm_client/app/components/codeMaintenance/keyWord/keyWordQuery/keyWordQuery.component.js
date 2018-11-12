// LINT_TAG BC3E190F37697511F8C813EF5980E0829D026831557B4257D4C9DC7E65BC743A
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
