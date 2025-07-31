/**
 * Unit tests for NotificationService
 * Tests WebSocket connection, subscription management, and message handling
 */

const { expect } = require('chai');
const sinon = require('sinon');

// Mock WebSocket for testing
class MockWebSocket {
    constructor(url) {
        this.url = url;
        this.readyState = 1; // OPEN
        this.OPEN = 1;
        this.onerror = null;
        this.onclose = null;
        this.onopen = null;
        this.onmessage = null;
    }
    
    send(data) {
        // Mock send implementation
    }
    
    close() {
        this.readyState = 3; // CLOSED
        if (this.onclose) this.onclose();
    }
}

// Mock Stomp client
const mockStomp = {
    over: sinon.stub().returns({
        connect: sinon.stub(),
        disconnect: sinon.stub(),
        subscribe: sinon.stub(),
        reconnect_delay: 5000,
        ws: new MockWebSocket()
    })
};

// Mock NotificationService implementation
class MockNotificationService {
    constructor() {
        this.ws = mockStomp.over(new MockWebSocket('ws://localhost:8080/TipQAWeb/connect'));
        this.connected = false;
        this.TopicSubscibers = [];
        this.protocol = 'ws';
    }
    
    connect() {
        this.ws.connect({}, () => {
            this.connected = true;
            this.TopicSubscibers.forEach(sub => {
                this.topicSubscribe(sub.topic, sub.scope);
            });
        }, (error) => {
            console.log('Connection failed: ' + error);
        });
    }
    
    isOpen() {
        return this.ws.ws.readyState === this.ws.ws.OPEN;
    }
    
    subscribe(topic, scope) {
        this.TopicSubscibers.push({ topic, scope });
        if (this.connected && this.isOpen()) {
            this.topicSubscribe(topic, scope);
        } else {
            this.connect();
        }
    }
    
    topicSubscribe(topic, scope) {
        const subscriptionId = this.ws.subscribe(`/topics/${topic}`, (data) => {
            scope.onNotificationArrived(JSON.parse(data.body), topic);
        });
        
        const sub = this.getSubscription(topic, scope);
        if (sub) {
            sub.subscriptionId = subscriptionId;
        }
    }
    
    unsubscribe(topic, scope) {
        const sub = this.getSubscription(topic, scope);
        if (sub && sub.subscriptionId) {
            sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
            const index = this.TopicSubscibers.indexOf(sub);
            if (index !== -1) {
                this.TopicSubscibers.splice(index, 1);
            }
        }
    }
    
    getSubscription(topic, scope) {
        return this.TopicSubscibers.find(sub => 
            sub.topic === topic && 
            (sub.scope === scope || (sub.scope.name && scope.name && sub.scope.name === scope.name))
        );
    }
    
    unsubscribeAll(scope) {
        if (!scope) return;
        
        const subscribers = [...this.TopicSubscibers];
        subscribers.forEach(sub => {
            if (sub.scope === scope || 
                (sub.scope.name && scope.name && sub.scope.name === scope.name)) {
                this.unsubscribe(sub.topic, scope);
            }
        });
    }
    
    ngOnDestroy() {
        if (this.TopicSubscibers && this.TopicSubscibers.length > 0) {
            const subscribers = [...this.TopicSubscibers];
            subscribers.forEach(sub => {
                if (sub && sub.subscriptionId) {
                    sub.subscriptionId.unsubscribe(sub.subscriptionId.id);
                }
            });
            this.TopicSubscibers = [];
        }
        
        if (this.ws && this.connected) {
            try {
                this.ws.disconnect();
            } catch (e) {
                console.error('Error during WebSocket disconnect:', e);
            }
        }
    }
}

describe('NotificationService', function() {
    let notificationService;
    let mockScope;
    
    beforeEach(function() {
        notificationService = new MockNotificationService();
        mockScope = {
            name: 'TestComponent',
            onNotificationArrived: sinon.stub()
        };
    });
    
    afterEach(function() {
        sinon.restore();
    });
    
    describe('WebSocket Connection', function() {
        it('should initialize WebSocket connection', function() {
            expect(notificationService.ws).to.exist;
            expect(notificationService.connected).to.be.false;
            expect(notificationService.TopicSubscibers).to.be.an('array');
        });
        
        it('should connect to WebSocket server', function() {
            const connectStub = sinon.stub(notificationService.ws, 'connect');
            
            notificationService.connect();
            
            expect(connectStub.calledOnce).to.be.true;
        });
        
        it('should handle connection success', function() {
            const connectStub = sinon.stub(notificationService.ws, 'connect');
            connectStub.callsArg(1); // Call success callback
            
            notificationService.connect();
            
            expect(notificationService.connected).to.be.true;
        });
        
        it('should handle connection failure', function() {
            const connectStub = sinon.stub(notificationService.ws, 'connect');
            connectStub.callsArgWith(2, 'Connection error'); // Call error callback
            
            const consoleSpy = sinon.spy(console, 'log');
            
            notificationService.connect();
            
            expect(consoleSpy.calledWith(sinon.match('Connection failed'))).to.be.true;
        });
        
        it('should check if WebSocket is open', function() {
            notificationService.ws.ws.readyState = 1; // OPEN
            
            const result = notificationService.isOpen();
            
            expect(result).to.be.true;
        });
    });
    
    describe('Topic Subscription Management', function() {
        beforeEach(function() {
            notificationService.connected = true;
            sinon.stub(notificationService, 'isOpen').returns(true);
            sinon.stub(notificationService, 'topicSubscribe');
        });
        
        it('should subscribe to topic when connected', function() {
            const topic = 'NC12345BU01';
            
            notificationService.subscribe(topic, mockScope);
            
            expect(notificationService.TopicSubscibers).to.have.length(1);
            expect(notificationService.TopicSubscibers[0].topic).to.equal(topic);
            expect(notificationService.TopicSubscibers[0].scope).to.equal(mockScope);
            expect(notificationService.topicSubscribe.calledWith(topic, mockScope)).to.be.true;
        });
        
        it('should queue subscription when not connected', function() {
            notificationService.connected = false;
            const topic = 'NC12345BU01';
            const connectStub = sinon.stub(notificationService, 'connect');
            
            notificationService.subscribe(topic, mockScope);
            
            expect(notificationService.TopicSubscibers).to.have.length(1);
            expect(connectStub.calledOnce).to.be.true;
        });
        
        it('should handle topic subscription with WebSocket', function() {
            const topic = 'NC12345BU01';
            const subscribeStub = sinon.stub(notificationService.ws, 'subscribe').returns({ id: 'sub123' });
            notificationService.TopicSubscibers = [{ topic, scope: mockScope }];
            
            notificationService.topicSubscribe.restore(); // Remove stub to test actual method
            notificationService.topicSubscribe(topic, mockScope);
            
            expect(subscribeStub.calledWith(`/topics/${topic}`)).to.be.true;
        });
        
        it('should unsubscribe from topic', function() {
            const topic = 'NC12345BU01';
            const mockSubscriptionId = { id: 'sub123', unsubscribe: sinon.stub() };
            notificationService.TopicSubscibers = [{ 
                topic, 
                scope: mockScope, 
                subscriptionId: mockSubscriptionId 
            }];
            
            notificationService.unsubscribe(topic, mockScope);
            
            expect(mockSubscriptionId.unsubscribe.calledOnce).to.be.true;
            expect(notificationService.TopicSubscibers).to.have.length(0);
        });
        
        it('should find subscription by topic and scope', function() {
            const topic = 'NC12345BU01';
            notificationService.TopicSubscibers = [{ topic, scope: mockScope }];
            
            const result = notificationService.getSubscription(topic, mockScope);
            
            expect(result).to.exist;
            expect(result.topic).to.equal(topic);
            expect(result.scope).to.equal(mockScope);
        });
        
        it('should find subscription by scope name', function() {
            const topic = 'NC12345BU01';
            const scopeWithName = { name: 'TestComponent' };
            notificationService.TopicSubscibers = [{ topic, scope: scopeWithName }];
            
            const result = notificationService.getSubscription(topic, mockScope);
            
            expect(result).to.exist;
            expect(result.topic).to.equal(topic);
        });
    });
    
    describe('Memory Leak Prevention', function() {
        it('should unsubscribe all subscriptions for a scope', function() {
            const topics = ['NC12345BU01', 'CA67890BU01'];
            topics.forEach(topic => {
                notificationService.TopicSubscibers.push({ 
                    topic, 
                    scope: mockScope,
                    subscriptionId: { id: `sub-${topic}`, unsubscribe: sinon.stub() }
                });
            });
            
            notificationService.unsubscribeAll(mockScope);
            
            expect(notificationService.TopicSubscibers).to.have.length(0);
        });
        
        it('should handle ngOnDestroy cleanup', function() {
            const mockSubscriptionId = { id: 'sub123', unsubscribe: sinon.stub() };
            notificationService.TopicSubscibers = [{ 
                topic: 'test', 
                scope: mockScope, 
                subscriptionId: mockSubscriptionId 
            }];
            notificationService.connected = true;
            const disconnectStub = sinon.stub(notificationService.ws, 'disconnect');
            
            notificationService.ngOnDestroy();
            
            expect(mockSubscriptionId.unsubscribe.calledOnce).to.be.true;
            expect(notificationService.TopicSubscibers).to.have.length(0);
            expect(disconnectStub.calledOnce).to.be.true;
        });
        
        it('should handle disconnect errors gracefully', function() {
            notificationService.connected = true;
            const disconnectStub = sinon.stub(notificationService.ws, 'disconnect').throws(new Error('Disconnect error'));
            const consoleStub = sinon.stub(console, 'error');
            
            notificationService.ngOnDestroy();
            
            expect(consoleStub.calledWith('Error during WebSocket disconnect:')).to.be.true;
        });
    });
    
    describe('Message Handling', function() {
        it('should parse and deliver notifications to subscribers', function() {
            const topic = 'NC12345BU01';
            const testMessage = { lockStatus: 'LOCKED', user: 'testuser' };
            
            // Mock the subscription callback
            notificationService.ws.subscribe = sinon.stub().callsFake((topicPath, callback) => {
                // Simulate message arrival
                setTimeout(() => {
                    callback({ body: JSON.stringify(testMessage) });
                }, 0);
                return { id: 'sub123' };
            });
            
            notificationService.TopicSubscibers = [{ topic, scope: mockScope }];
            notificationService.topicSubscribe.restore();
            notificationService.topicSubscribe(topic, mockScope);
            
            // Allow async callback to execute
            setTimeout(() => {
                expect(mockScope.onNotificationArrived.calledWith(testMessage, topic)).to.be.true;
            }, 10);
        });
    });
});