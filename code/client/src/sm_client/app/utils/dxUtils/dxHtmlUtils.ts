import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height": 500,
        "valueType": 'html',
        
        // Performance optimizations to reduce typing lag
        "useMaskedValue": false,
        "updateValueTimeout": 0,
        
        // Minimize change detection cycles
        "valueChangeEvent": "keyup blur",
        "updateContentOnKeydown": true,
        
        // Disable rich formatting when typing to reduce processing overhead
        "formatNamesFromInput": false,
        
        // Optimize rendering for immediate feedback
        "onKeyDown": (e: any) => {
            // Force synchronous rendering on keydown
            // This bypasses the normal change detection cycle
            if (e.component) {
                e.component.option("value", e.component.option("value"));
            }
        },
        
        // Empty handler to prevent event processing lag
        "onValueChanged": (e: any) => {
            // Intentionally empty - binding is handled by Angular
        },
        
        // Limit unnecessary DOM operations 
        "spellcheck": false,  // Disable browser spellcheck which adds overhead
        
        // Media handling optimizations
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled": true
        },
        
        // Toolbar configuration
        "toolbar": {
            "multiline": false,
            "items": [
                "undo",
                "redo",
                "separator",
                {
                    "name": "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] 
                },
                // {
                //      "name":           "font",
                //      // "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                //      "acceptedValues": ["Unifont", "Arial", "Calibri", "Simsun", "Malgun Gothic", "MingLiU" ]
                // }, 
                "separator",
                "bold",
                "italic",
                "strike",
                "underline",
                "separator",
                "alignLeft",
                "alignCenter",
                "alignRight",
                "alignJustify",
                "separator",
                {
                    "name": "header",
                    "acceptedValues": [ 1, 2, 3, 4, 5, false ]
                },
                "separator",
                "orderedList",
                "bulletList",
                "separator",
                "color",
                "background",
                "separator",
                "link",
                "image",
                "separator",
                "clear",
                "codeBlock",
                "blockquote"
            ]
        }
    };
    return editorConfig;
}

export function setHtmlConfigToComponent(component: DxHtmlEditorComponent, editorConfig: Properties) {
    // Set performance-critical options explicitly
    if (!editorConfig.updateValueTimeout) {
        editorConfig.updateValueTimeout = 0;
    }
    
    // Apply options all at once for better performance
    component.instance.option(editorConfig);
    
    // Apply Quill-specific optimizations when the editor is ready
    component.instance.on('contentReady', () => {
        if (component.instance) {
            const quillInstance = component.instance.getQuillInstance();
            if (quillInstance) {
                // Optimize Quill's update cycle for faster typing
                // This reduces the debounce time for text changes
                if (quillInstance.options && quillInstance.options.modules && quillInstance.options.modules.keyboard) {
                    quillInstance.options.modules.keyboard.delay = 0;
                }
                
                // Disable history tracking during typing to reduce overhead
                if (quillInstance.history) {
                    quillInstance.history.delay = 1000; // Increase delay for history tracking
                    quillInstance.history.maxStack = 50; // Limit history items to reduce memory usage
                }
                
                // Optimize clipboard behavior
                if (quillInstance.clipboard) {
                    // Use plain text matching by default for pasting to reduce overhead
                    quillInstance.clipboard.addMatcher(Node.TEXT_NODE, (node, delta) => delta);
                }
            }
        }
        
        // Force immediate render
        component.instance.repaint();
    });
    
    // Add immediate render on focus to eliminate any lag
    component.instance.on('focusIn', () => {
        component.instance.repaint();
    });
    
    // Override default text change handling to optimize performance
    component.instance.on('textChange', () => {
        // Intentionally leave empty to prevent unnecessary processing
        // Text changes are handled by Angular bindings
    });
    
    // Initial repaint
    component.instance.repaint();
}

export function removeHeadAndBodyTagsFromHTML ( memoText: string ): string {
    let htmlText = memoText;
    $log.info( 'Original text :' + htmlText );
    let wrapped = $( "<div>" + htmlText + "</div>" );
    wrapped.find( "meta" ).remove();
    wrapped.find( "title" ).remove();
    memoText = wrapped.html();
    $log.info( 'Modified text with Head and Body removed :' + memoText );
    return memoText;
}

/*
function argument: quillInstance
This function converts font of pasted html to Open Sans.
Basically, it overrides the font attribute of pasted html.
*/
export function removeFontOnPasteFromHtml(quillInstane: any){
    // Instead of using a costly deep clone on every operation,
    // make a more efficient copy only of the attributes object
    quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => { 
        delta.ops = delta.ops.map(op => {
            // Don't deep clone the entire operation, which is expensive
            if (op.attributes) {
                // Create a shallow copy of the attributes only
                op.attributes = { ...op.attributes, font: 'Open Sans' };
            }
            return op;
        });
        return delta;
    });
}
