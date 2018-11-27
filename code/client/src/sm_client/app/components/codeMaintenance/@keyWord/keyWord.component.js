// LINT_TAG A21269F242ED46D2385615C08393C5EF682418EED7FFEC14F7985F383A984763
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