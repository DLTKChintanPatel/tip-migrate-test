// LINT_TAG 9431F6B74B57D9CFB90F736D952AB722FCF56FF807CA9C2DE2BBC2D62EBCF1C1
'use strict';
import template from './RISerialNumber.html!text';
import controller from './RISerialNumber.controller';

let RISerialNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			saveevent: '@',
			confirmModalYesEvent: '@',
			confirmModalNoEvent: '@',
			warningModalOkEvent: '@'
		},
		bindToController: true
	};
};

export default RISerialNumberComponent;
