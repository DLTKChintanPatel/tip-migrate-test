import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled":        true
        },
        "toolbar": {
            "multiline": false,
            "items":     [
                "undo",
                "redo",
                "separator",
                {
                    "name":           "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] },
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
                    "name":           "header",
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

    // Bug #2372777: Fix DevExtreme link and image dialog behavior - ensure all field values are preserved
    if (!(window as any).tipDevExtremeDialogObserverInstalled) {
        (window as any).tipDevExtremeDialogObserverInstalled = true;

        // Helper: Apply image dimensions
        function applyImageDimensions(urlValue: string, widthValue: string, heightValue: string) {
            const images = document.querySelectorAll('img[src="' + urlValue + '"]');
            images.forEach((img: any) => {
                img.style.pointerEvents = 'auto';
                img.style.display = 'inline-block';

                if (widthValue && widthValue.trim()) {
                    const widthPx = widthValue.includes('px') ? widthValue : widthValue + 'px';
                    img.style.width = widthPx;
                    img.setAttribute('width', widthValue.replace('px', ''));
                }

                if (heightValue && heightValue.trim()) {
                    const heightPx = heightValue.includes('px') ? heightValue : heightValue + 'px';
                    img.style.height = heightPx;
                    img.setAttribute('height', heightValue.replace('px', ''));
                }
            });
        }

        // Helper: Create post-dialog observer
        function createPostDialogObserver(dialogNode: any, callback: () => void) {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    mutation.removedNodes.forEach((node) => {
                        if (node === dialogNode || (node as Element)?.contains?.(dialogNode)) {
                            observer.disconnect();
                            setTimeout(callback, 100);
                        }
                    });
                });
            });
            observer.observe(document.body, { childList: true, subtree: true });
        }

        // Function to fix DevExtreme image dialog behavior
        function setupImageDialogFix(dialogNode: any, urlInput: HTMLInputElement) {
            const widthInput = dialogNode.querySelector('input[name="width"], input[placeholder*="width" i], input[aria-label*="width" i], .dx-texteditor-input[aria-label*="width" i]');
            const heightInput = dialogNode.querySelector('input[name="height"], input[placeholder*="height" i], input[aria-label*="height" i], .dx-texteditor-input[aria-label*="height" i]');
            const okButton = dialogNode.querySelector('.dx-button, button');

            if (okButton) {
                okButton.addEventListener('click', function() {
                    const urlValue = urlInput.value;
                    const widthValue = widthInput ? (widthInput as HTMLInputElement).value : '';
                    const heightValue = heightInput ? (heightInput as HTMLInputElement).value : '';

                    if (urlValue) {
                        // Always apply image dimensions immediately (no condition needed)
                        setTimeout(() => applyImageDimensions(urlValue, widthValue, heightValue), 100);

                        // Always create post-dialog observer (ensures dimensions persist)
                        createPostDialogObserver(dialogNode, () => applyImageDimensions(urlValue, widthValue, heightValue));
                    }
                }, true);
            }
        }

        // Helper: Apply link fixes
        function applyLinkFixes(urlValue: string, textValue: string) {
            const links = document.querySelectorAll('a[href="' + urlValue + '"]');
            links.forEach((link: any) => {
                if (textValue !== urlValue) {
                    link.textContent = textValue;
                } else if (link.textContent === urlValue) {
                    link.textContent = textValue;
                }

                link.style.pointerEvents = 'auto';
                link.style.cursor = 'pointer';

                if (!link.target && urlValue.startsWith('http')) {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }

                link.addEventListener('click', function(e: any) {
                    if (link.href && !e.defaultPrevented) {
                        e.preventDefault();
                        e.stopPropagation();

                        if (link.target === '_blank') {
                            window.open(link.href, '_blank', 'noopener,noreferrer');
                        } else {
                            window.location.href = link.href;
                        }
                    }
                }, true);
            });
        }

        // Function to fix DevExtreme link dialog behavior
        function setupLinkDialogFix(dialogNode: any, urlInput: HTMLInputElement) {
            const textInput = dialogNode.querySelector('input[name="text"], input[placeholder*="text" i], textarea[name="text"], .dx-texteditor-input[aria-label*="text" i]');
            const targetCheckbox = dialogNode.querySelector('input[type="checkbox"], .dx-checkbox input, [role="checkbox"]');
            const okButton = dialogNode.querySelector('.dx-button, button');

            if (okButton) {
                const clickHandler = function() {
                    const urlValue = urlInput.value;
                    const textValue = textInput ? (textInput as HTMLInputElement).value : '';

                    // Determine if "Open in new window" is selected
                    let shouldOpenInNewWindow = false;
                    if (targetCheckbox) {
                        if (targetCheckbox.type === 'checkbox') {
                            shouldOpenInNewWindow = (targetCheckbox as HTMLInputElement).checked;
                        } else if (targetCheckbox.classList.contains('dx-checkbox-checked')) {
                            shouldOpenInNewWindow = true;
                        } else if (targetCheckbox.getAttribute('aria-checked') === 'true') {
                            shouldOpenInNewWindow = true;
                        }
                    }

                    if (urlValue && textValue && textValue.trim()) {
                        applyLinkFixes(urlValue, textValue);
                        createPostDialogObserver(dialogNode, () => applyLinkFixes(urlValue, textValue));
                    }
                };

                okButton.addEventListener('click', clickHandler, true);
                okButton.addEventListener('mousedown', clickHandler, true);
            }
        }

        // Global mutation observer to detect DevExtreme link and image dialogs
        const globalObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node: any) => {
                    if (node.nodeType === 1) {
                        if (node.classList?.contains('dx-popup') ||
                            node.querySelector?.('.dx-popup-content') ||
                            node.classList?.contains('dx-overlay-wrapper')) {

                            setTimeout(() => {
                                const urlInput = node.querySelector('input[type="url"], input[placeholder*="url" i], input[placeholder*="link" i], .dx-textbox input');

                                if (urlInput) {
                                    // Determine if this is a link dialog or image dialog
                                    const hasTextInput = node.querySelector('input[name="text"], input[placeholder*="text" i], .dx-texteditor-input[aria-label*="text" i]');
                                    const hasAltInput = node.querySelector('input[name="alt"], input[placeholder*="alt" i], input[aria-label*="alt" i]');
                                    const hasWidthInput = node.querySelector('input[name="width"], input[placeholder*="width" i], input[aria-label*="width" i]');

                                    if (hasAltInput || hasWidthInput) {
                                        // This is an image dialog
                                        setupImageDialogFix(node, urlInput);
                                    } else if (hasTextInput) {
                                        // This is a link dialog
                                        setupLinkDialogFix(node, urlInput);
                                    } else {
                                        // Default to link dialog if unclear
                                        setupLinkDialogFix(node, urlInput);
                                    }
                                }
                            }, 50);
                        }
                    }
                });
            });
        });

        // Start global observer
        globalObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    return editorConfig;
}

export function setHtmlConfigToComponent(component: DxHtmlEditorComponent, editorConfig: Properties) {
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }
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
    quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => {
        delta.ops = delta.ops.map(op => {
            let updated_op = lodash.cloneDeep(op);
            if (updated_op.attributes !== undefined && updated_op.attributes !== null) {
                updated_op.attributes.font = 'Open Sans';
            }
            return updated_op;
        })
        return delta;
    })
}



export function getDefaultTinyMCEEditorConfig(self: any, isReadOnly: boolean) {
    let editorConfig = {
        license_key: 'gpl',
        branding: false,
        elementpath: false,
        base_url: 'assets/tinymce', // Root for resources
        suffix: '.min',
        readonly: false,
        browser_spellcheck: false,
        content_css: [
            'assets/global/css/tinymceCustom.css',
            'assets/global/css/bootstrap.css',
            'assets/global/css/devExTheme.css'
        ],
        menubar: false,
        plugins: [
            'advlist', 'autolink', 'link', 'image', 'lists',
            'searchreplace', 'fullscreen', 'media', 'table'
          ],
        toolbar: 'styles | bold italic underline strikethrough subscript superscript | fontsize | forecolor backcolor | alignleft aligncenter alignright alignjustify | ' +
            'bullist numlist outdent indent | link image media fullscreen',
        font_size_formats: "8px 9px 10px 11px 12px 14px 18px 24px 36px",
        paste_data_images: true, // if you want to support inline images
        paste_enable_default_filters: false,
        paste_webkit_styles: 'all',
        paste_merge_formats: true,
        paste_retain_style_properties: 'all',
        image_title: true,
        automatic_uploads: true,
        file_picker_types: 'image',
        file_picker_callback: (cb, value, meta) => {
            const input = document.createElement('input');
            input.setAttribute('type', 'file');
            input.setAttribute('accept', 'image/*');
            input.onchange = () => {
                const file = input.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                        cb(reader.result as string, { title: file.name });
                    };
                    reader.onerror = () => {
                        $log.error('Image uploading or loading failed');
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        },
        images_upload_handler: (blobInfo, progress) => new Promise((resolve, reject) => {
            try {
                // blobInfo.blob() gives the blob
                // blobInfo.base64() gives the base64 string data
                const base64str = `data:${blobInfo.blob().type};base64,${blobInfo.base64()}`;
                resolve(base64str); // Resolve the promise with the base64 data URI
            } catch (e) {
                reject({ message: "Image to base64 conversion failed: " + e.message, remove: true });
            }
        }),
        setup: (editor) => {

            const update = () => {
                self.updateSpecificInstructionText();
            };

            // Covers keystrokes and simple typing
            editor.on('input', update);

            // Covers Ctrl+X (cut), Ctrl+V (paste), and mouse-based paste
            editor.on('paste', update);

            // Covers undo and redo manually
            editor.on('Undo', update);
            editor.on('Redo', update);

            // Optional: also capture delete key (backspace / delete)
            editor.on('keydown', (e) => {
                const key = e.key;
                if (key === 'Delete' || key === 'Backspace') {
                    // Wait a tick for DOM to update
                    setTimeout(update, 0);
                }
            });

            editor.on('ExecCommand', (e) => {
                // Called for toolbar actions like Bold, Italic, etc. except fullScreen
                if (e.command === 'mceFullScreen' || e.command === 'mceFocus' || e.command === 'SelectAll') return;

                // Only run update if editor has focus
                if (editor.hasFocus()) {
                    update();
                }
            });

            editor.on('click', (event) => {
                if (event.target.type === 'checkbox') {
                    setTimeout(() => {
                        const checkboxElement = event.target;

                        checkboxElement.checked = !checkboxElement.checked;
                        checkboxElement.dispatchEvent(new Event('change'));
                    }, 300);
                    self.updateSpecificInstructionText();
                }
            });
        },
        init_instance_callback: (editor) => {
            self.tinyMceLoaded = true;

            const body = editor.getBody();
            if (body) {
                body.addEventListener('cut', () => {
                    setTimeout(() => self.updateSpecificInstructionText(), 0);
                });
            }
            
            self.tinyMceEditor.editor.off('blur');
        },
        content_style: `
            body {
                padding: 10px;
                font-family: "Open Sans", sans-serif;
                overflow-x: auto;
            }
            table, th, td {
                border: 1px solid black;
                border-collapse: collapse;
            }
            th, td {
                padding: 5px;
            }
            `
    };
    if (isReadOnly) {
        editorConfig.readonly = true;
    }
    return editorConfig;
}
