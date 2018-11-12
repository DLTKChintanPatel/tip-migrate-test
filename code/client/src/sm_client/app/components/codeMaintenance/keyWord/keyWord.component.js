// LINT_TAG EC79B58DE0961002F12F711146592D20B791F2076764058A151D1E415C6006AB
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