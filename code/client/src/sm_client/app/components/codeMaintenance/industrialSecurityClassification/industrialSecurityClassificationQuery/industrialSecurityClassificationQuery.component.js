// LINT_TAG 9BEBCA6CBB51EFA1E971AAE72D2801ED4CBAB53D18212609FB092E5B950B990B
'use strict';
import template from './industrialSecurityClassificationQuery.html!text';
import controller from './industrialSecurityClassificationQuery.controller';

let industrialSecurityClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationQueryComponent;
