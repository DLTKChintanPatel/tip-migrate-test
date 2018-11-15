// LINT_TAG 4D913A118E97807699CC21EB0949CA63A800A219666EC0D3DDC2D799333DF054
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
