// LINT_TAG CDA5D1DA8EBA9D96E3B3D611B8F5F301831AA4E0CAD7F7BBDA0AC156FC77DD22
'use strict';
import template from './factoryCodeFormView.html!text';
import controller from './factoryCodeFormView.controller';

let factoryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeFormViewComponent;
