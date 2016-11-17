// Have to import angular first before angular-mocks
// https://github.com/Workiva/karma-jspm/issues/23
'use strict';
import angular from 'angular';
import 'angular-mocks';
import UpdateLocationModule from './updateLocation'
import UpdateLocationController from './updateLocation.controller';
import UpdateLocationComponent from './updateLocation.component';
import UpdateLocationTemplate from './updateLocation.html!text';

describe('UpdateLocation', ()=>{
	let $rootScope,
	makeController;

	beforeEach(angular.mock.module(UpdateLocationModule.name));
	beforeEach(angular.mock.inject((_$rootScope_)=>{
		$rootScope = _$rootScope_;
		makeController = ()=>{
			return new UpdateLocationController();
		};
	}));

	describe('Module', ()=>{
		// test things about the component module
		// checking to see if it registers certain things and what not
		// test for best practices with naming too
		// test for routing
	});

	describe('Controller', ()=>{
		// test your controller here

		it('should have a name property [REMOVE]', ()=>{ // erase me if you remove this.name from the controller
			let controller = makeController();

			expect(controller).to.have.property('name');
		});
	});

	describe('Template', ()=>{
		// test the template
		// use Regexes to test that you are using the right bindings {{  }}

		it('should have name in template [REMOVE]', ()=>{
			expect(UpdateLocationTemplate).to.match(/{{\s?vm\.name\s?}}/g);
		});
	});


	describe('Component', ()=>{
			// test the component/directive itself
			let component = UpdateLocationComponent();

			it('should use the right template',()=>{
				expect(component.template).to.equal(UpdateLocationTemplate);
			});

			it('should use controllerAs', ()=>{
				expect(component).to.have.property('controllerAs');
			});

			it('should use the right controller', ()=>{
				expect(component.controller).to.equal(UpdateLocationController);
			});
	});
});






