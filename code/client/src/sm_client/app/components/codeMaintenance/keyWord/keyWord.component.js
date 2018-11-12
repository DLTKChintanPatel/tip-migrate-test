// LINT_TAG 26B1CF441B0D5A5DD52CE9552AF5E7BB7595125FD9E1459D4411B25FD2EB72B8
'use strict';
import template from './keyWord.html!text';
import controller from './keyWordState.controller';

let keyWordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordComponent;