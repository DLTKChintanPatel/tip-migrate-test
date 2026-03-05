import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
        // Bug #2372777: Enable URL input fields in image dialog
        "imageUpload": {
            "fileUploadMode": "base64" // Changed from "both" to "base64" to avoid server upload
        },
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled":        true
        },
        // Bug #2474647: Setup clipboard image paste handler
        "onContentReady": (e) => {
            try {
                const editorInstance = e.component;
                const editorElement = editorInstance.element();
                const quillInstance = editorInstance.getQuillInstance();

                if (editorElement && quillInstance) {
                    setupImagePasteHandler(editorElement, quillInstance);
                }
            } catch (error) {
                $log.warn('Failed to setup image paste handler:', error);
            }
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

        // Helper: Apply image dimensions and alt text
        function applyImageDimensions(urlValue: string, widthValue: string, heightValue: string, altValue?: string) {
            setTimeout(() => {
                let images = document.querySelectorAll('img[src="' + urlValue + '"]');
                if (images.length === 0) {
                    const editorContent = document.querySelector('.dx-htmleditor-content');
                    if (editorContent) images = editorContent.querySelectorAll('img[src="' + urlValue + '"]');
                }
                if (images.length > 0) processImagesInEditor(images, widthValue, heightValue, altValue);
            }, 500);
        }
        // Process images and apply dimensions/alt text
        function processImagesInEditor(images: NodeListOf<Element>, widthValue: string, heightValue: string, altValue?: string) {
            images.forEach((img: any) => {
                img.style.pointerEvents = 'auto';
                img.style.display = 'inline-block';

                if (widthValue?.trim()) {
                    const widthPx = widthValue.includes('px') ? widthValue : widthValue + 'px';
                    img.style.width = widthPx;
                    img.setAttribute('width', widthValue.replace('px', ''));
                }
                if (heightValue?.trim()) {
                    const heightPx = heightValue.includes('px') ? heightValue : heightValue + 'px';
                    img.style.height = heightPx;
                    img.setAttribute('height', heightValue.replace('px', ''));
                }

                // Apply alt text if provided
                if (altValue?.trim()) {
                    const newAltValue = altValue.trim();
                    if (img.getAttribute('alt') !== newAltValue) {
                        img.setAttribute('alt', newAltValue);
                        img.setAttribute('title', newAltValue);
                        img.setAttribute('data-alt-display', newAltValue);
                        document.querySelector(`[data-tip-image-id="${img.src.substring(0, 50)}"]`)?.remove();
                        let overlayContainer = document.getElementById('tip-alt-overlay-container') || (() => {
                            const container = document.createElement('div');
                            container.id = 'tip-alt-overlay-container';
                            container.style.cssText = 'position:fixed!important;top:0!important;left:0!important;pointer-events:none!important;z-index:999999!important;width:100%!important;height:100%!important';
                            document.body.appendChild(container);
                            return container;
                        })();
                        const altOverlay = document.createElement('div');
                        altOverlay.className = 'tip-alt-overlay';
                        altOverlay.setAttribute('data-tip-image-id', img.src.substring(0, 50));
                        altOverlay.textContent = newAltValue;
                        altOverlay.style.cssText = 'position:absolute!important;font-style:italic!important;color:#666!important;font-size:12px!important;font-family:Arial,sans-serif!important;white-space:nowrap!important;pointer-events:none!important';
                        const updatePos = () => {
                            if (document.body.contains(img) && document.body.contains(altOverlay)) {
                                const rect = img.getBoundingClientRect();
                                altOverlay.style.top = (rect.bottom + 2) + 'px';
                                altOverlay.style.left = rect.left + 'px';
                            }
                        };
                        overlayContainer.appendChild(altOverlay);
                        updatePos();
                        let timeout: any;
                        const handleUpdate = () => {
                            if (timeout) clearTimeout(timeout);
                            timeout = setTimeout(updatePos, 16);
                        };
                        window.addEventListener('scroll', handleUpdate, true);
                        window.addEventListener('resize', handleUpdate);
                    }
                } else {
                    img.removeAttribute('data-alt-display');
                    img.removeAttribute('alt');
                    img.removeAttribute('title');
                    document.querySelector(`[data-tip-image-id="${img.src.substring(0, 50)}"]`)?.remove();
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
            // Use positional approach based on screenshot structure: URL, Width, Height, Alt Text
            const allInputs = Array.from(dialogNode.querySelectorAll('input, textarea, .dx-texteditor-input'));

            let widthInput: HTMLInputElement | null = null;
            let heightInput: HTMLInputElement | null = null;
            let altInput: HTMLInputElement | null = null;

            // Based on screenshot: Position 0=URL, 1=Width, 2=Height, 3=Alt Text
            if (allInputs.length >= 4) {
                widthInput = allInputs[1] as HTMLInputElement;   // Second input = width
                heightInput = allInputs[2] as HTMLInputElement; // Third input = height
                altInput = allInputs[3] as HTMLInputElement;     // Fourth input = alt text
            }
            // Find OK/Add button with multiple strategies
            let okButton = dialogNode.querySelector('.dx-button[aria-label*="ok" i], button[type="submit"], .dx-button.dx-button-mode-contained');
            if (!okButton) {
                // Fallback: find button by text content
                const buttons = dialogNode.querySelectorAll('.dx-button, button');
                for (let btn of buttons) {
                    const text = btn.textContent?.toLowerCase() || '';
                    if (text.includes('ok') || text.includes('add') || text.includes('apply')) {
                        okButton = btn;
                        break;
                    }
                }
            }

            if (okButton) {
                okButton.addEventListener('click', function() {
                    const urlValue = urlInput.value;
                    const widthValue = widthInput ? widthInput.value : '';
                    const heightValue = heightInput ? heightInput.value : '';
                    const altValue = altInput ? altInput.value : '';

                    if (urlValue) {
                        // Apply immediately for first insertion
                        setTimeout(() => {
                            applyImageDimensions(urlValue, widthValue, heightValue, altValue);
                        }, 100);

                        // Also apply after dialog closes to ensure persistence (for updates)
                        createPostDialogObserver(dialogNode, () => {
                            applyImageDimensions(urlValue, widthValue, heightValue, altValue);
                        });
                    }
                }, true);
            }
        }

        // Helper: Apply link fixes - simplified to work with persistent monitor
        function applyLinkFixes(urlValue: string, textValue: string, openInNewWindow?: boolean) {
            const links = document.querySelectorAll('a[href="' + urlValue + '"]');
            links.forEach((link: any) => {
                if (textValue && textValue.trim() && textValue !== urlValue) {
                    link.textContent = textValue.trim();
                }
                // Set target based on user preference
                if (openInNewWindow !== undefined) {
                    if (openInNewWindow) {
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                    } else {
                        link.removeAttribute('target');
                        link.removeAttribute('rel');
                    }
                }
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
                    // Check if "Open in new window" is selected
                    let openInNewWindow = false;
                    if (targetCheckbox) {
                        if (targetCheckbox.type === 'checkbox') {
                            openInNewWindow = (targetCheckbox as HTMLInputElement).checked;
                        } else if (targetCheckbox.classList.contains('dx-checkbox-checked') ||
                                   targetCheckbox.getAttribute('aria-checked') === 'true') {
                            openInNewWindow = true;
                        }
                    }

                    if (urlValue) {
                        // Apply text content and target setting
                        setTimeout(() => {
                            applyLinkFixes(urlValue, textValue, openInNewWindow);
                        }, 100);

                        createPostDialogObserver(dialogNode, () => {
                            applyLinkFixes(urlValue, textValue, openInNewWindow);
                        });
                    }
                };

                okButton.addEventListener('click', clickHandler, true);
            }
        }

        // Global mutation observer to detect DevExtreme link and image dialogs
        const globalObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node: any) => {
                    if (node.nodeType === 1) {
                        if (node.classList?.contains('dx-popup') ||
                            node.querySelector?.('.dx-popup-content') ||
                            node.classList?.contains('dx-overlay-wrapper') ||
                            node.classList?.contains('dx-widget') ||
                            node.querySelector?.('.dx-formdialog')) {

                            setTimeout(() => {
                                // Get all inputs to determine dialog type
                                const allInputs = Array.from(node.querySelectorAll('input, .dx-texteditor-input'));
                                const urlInput = allInputs[0] || node.querySelector([
                                    'input[type="url"]',
                                    'input[placeholder*="url" i]',
                                    'input[placeholder*="link" i]',
                                    '.dx-textbox input',
                                    '.dx-texteditor-input',
                                    'input[aria-label*="url" i]',
                                    'input[name*="url" i]'
                                ].join(', '));

                                if (urlInput) {
                                    // Detect if this is an image dialog based on number of inputs and content
                                    const isImageDialog = allInputs.length >= 4 || // Image dialog typically has 4+ inputs
                                        node.textContent?.toLowerCase().includes('alternate text') ||
                                        node.textContent?.toLowerCase().includes('image') ||
                                        node.textContent?.toLowerCase().includes('width') ||
                                        node.textContent?.toLowerCase().includes('height');

                                    if (isImageDialog) {
                                        setupImageDialogFix(node, urlInput);
                                    } else {
                                        setupLinkDialogFix(node, urlInput);
                                    }
                                }
                            }, 100);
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

        // Add persistent link monitor that re-applies handlers when editor state changes
        function ensureLinksAreClickable() {
            const allLinks = document.querySelectorAll('.dx-htmleditor-content a');
            allLinks.forEach((link: any) => {
                if (!link.tipLinkHandlerApplied) {
                    link.tipLinkHandlerApplied = true;

                    // Ensure link is visually and functionally clickable
                    link.style.pointerEvents = 'auto';
                    link.style.cursor = 'pointer';

                    // Only set security attributes for external links, don't force target
                    if (link.href && link.href.startsWith('http') && link.target === '_blank') {
                        link.rel = 'noopener noreferrer';
                    }

                    // Add persistent click handler
                    link.addEventListener('click', function(e: any) {
                        e.preventDefault();
                        e.stopPropagation();

                        if (link.href) {
                            if (link.target === '_blank') {
                                window.open(link.href, '_blank', 'noopener,noreferrer');
                            } else {
                                window.location.href = link.href;
                            }
                        }
                    }, true);
                }
            });
        }

        // Run link monitor immediately and on intervals
        ensureLinksAreClickable();
        setInterval(ensureLinksAreClickable, 1000);

        // Also run when editor content changes
        const contentObserver = new MutationObserver(() => {
            setTimeout(ensureLinksAreClickable, 100);
        });

        // Monitor all HTML editors for content changes
        setTimeout(() => {
            const editors = document.querySelectorAll('.dx-htmleditor-content');
            editors.forEach(editor => {
                contentObserver.observe(editor, {
                    childList: true,
                    subtree: true
                });
            });
        }, 1000);
    }
    // Bug #2474647: Function to handle clipboard image paste
    function setupImagePasteHandler(editorElement: any, quillInstance: any) {
        if (editorElement.tipImagePasteHandlerInstalled) {
            return; // Already installed
        }
        editorElement.tipImagePasteHandlerInstalled = true;

        const handlePaste = (e: ClipboardEvent) => {
            try {
                if (!e.clipboardData || !e.clipboardData.items) {
                    return;
                }

                const items = Array.from(e.clipboardData.items);
                const imageItem = items.find(item => item.type.startsWith('image/'));

                if (imageItem) {
                    e.preventDefault();
                    e.stopPropagation();

                    const file = imageItem.getAsFile();
                    if (!file) {
                        return;
                    }

                    // Validate file size (512KB limit for memo fields to avoid server bad requests)
                    if (file.size > 524288) {
                        $log.warn('Image too large for paste operation (512KB limit):', file.size);
                        alert('Image is too large. Please use images smaller than 512KB for memo fields.');
                        return;
                    }

                    // Validate file type
                    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
                    if (!allowedTypes.includes(file.type)) {
                        $log.warn('Unsupported image type for paste operation:', file.type);
                        return;
                    }

                    // Convert to base64 and insert as image (same as Add Image button)
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        try {
                            const base64Data = e.target.result as string;

                            // Insert the image as base64 data URL (same format as Add Image button)
                            const selection = quillInstance.getSelection();
                            const index = selection ? selection.index : quillInstance.getLength();

                            // Insert image using Quill's built-in image format
                            quillInstance.insertEmbed(index, 'image', base64Data, 'user');

                            // Move cursor after the image
                            quillInstance.setSelection(index + 1);

                            $log.info('Image pasted as base64 data URL (same format as Add Image button)');

                            // Show success message briefly
                            setTimeout(() => {
                                const successMsg = document.createElement('div');
                                successMsg.textContent = 'Image pasted successfully';
                                successMsg.style.cssText = 'position:fixed;top:20px;right:20px;background:#4CAF50;color:white;padding:10px;border-radius:4px;z-index:10000';
                                document.body.appendChild(successMsg);
                                setTimeout(() => successMsg.remove(), 2000);
                            }, 100);
                        } catch (error) {
                            $log.error('Error inserting pasted image:', error);
                            alert('Failed to paste image. Please try using the Add Image button instead.');
                        }
                    };

                    reader.onerror = () => {
                        $log.error('Error reading pasted image file');
                        alert('Failed to read pasted image. Please try again.');
                    };

                    // Read file as data URL (base64)
                    reader.readAsDataURL(file);
                }
            } catch (error) {
                $log.error('Error in paste handler:', error);
            }
        };

        // Add paste event listener
        editorElement.addEventListener('paste', handlePaste, true);

        // Also add to the editor content area specifically
        setTimeout(() => {
            const editorContent = editorElement.querySelector('.dx-htmleditor-content');
            if (editorContent && !editorContent.tipImagePasteHandlerInstalled) {
                editorContent.tipImagePasteHandlerInstalled = true;
                editorContent.addEventListener('paste', handlePaste, true);
            }
        }, 100);
    }

    return editorConfig;
}

export function setHtmlConfigToComponent(component: DxHtmlEditorComponent, editorConfig: Properties) {
    // Apply options using the original method
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }

    // Apply Quill-specific optimizations when the editor is ready
    component.instance.on('contentReady', () => {
        if (component.instance) {
            const quillInstance = component.instance.getQuillInstance();
            if (quillInstance) {
                // Optimize Quill's update cycle for faster typing
                if (quillInstance.options && quillInstance.options.modules && quillInstance.options.modules.keyboard) {
                    quillInstance.options.modules.keyboard.delay = 0;
                }

                // Reduce history overhead during typing
                if (quillInstance.history) {
                    quillInstance.history.delay = 1000;
                    quillInstance.history.maxStack = 50;
                }

                setupEmptyTableCleanup(quillInstance);
            }
        }
    });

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
Also auto-removes empty table shells left behind when a user deletes all content
inside a table that was pasted from MS Office (Bug #2599197).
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

    setupEmptyTableCleanup(quillInstane);
}

/*
Bug #2599197: Shared empty-table cleanup for ALL DevExtreme HTML editors.
When a user deletes all content inside a table pasted from MS Office, the empty
table shell stays in the editor and prints as a visible grid on NC reports.
After every user edit, this removes any table whose cells are entirely empty.
Called from setHtmlConfigToComponent (covers all manual editors) and
htmlEditorOnContentReady in tip-qa-ui (covers all dynamic fields).
*/
export function setupEmptyTableCleanup(quillInstance: any) {
    if (!quillInstance || quillInstance._tipEmptyTableCleanupInstalled) return;
    quillInstance._tipEmptyTableCleanupInstalled = true;

    quillInstance.on('text-change', (delta: any, oldDelta: any, source: string) => {
        if (source !== 'user') return;
        setTimeout(() => {
            try {
                const root = quillInstance.root;
                if (!root) return;
                const tables = root.querySelectorAll('table');
                let removed = false;
                tables.forEach((table: HTMLElement) => {
                    const text = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                    if (!text) {
                        table.parentNode?.removeChild(table);
                        removed = true;
                    }
                });
                if (removed) {
                    // Use 'api' source so component text-change listeners
                    // (which check source === 'user') do not fire an extra save.
                    quillInstance.update('api');
                }
            } catch (error) {
                $log.error('Bug #2599197: Error removing empty table:', error);
            }
        }, 0);
    });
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
        image_description: true,  // Enable alt text field
        image_dimensions: true,   // Enable width/height fields
        image_advtab: true,       // Enable advanced tab with more options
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
            console.log('TIP Bug #2372777: TinyMCE image dialog fix loaded and active');

            editor.on('input', (event) => {
                if (!editor.hasFocus()) {
                    return;
                }
                self.updateSpecificInstructionText();

                // Bug #2599197: When a user deletes all content inside a table pasted
                // from MS Office, the empty table shell stays and prints as a grid.
                // Remove any table whose cells are entirely empty after each edit.
                try {
                    const tables = editor.dom.select('table');
                    tables.forEach((table: HTMLElement) => {
                        const text = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                        if (!text) {
                            editor.dom.remove(table);
                        }
                    });
                } catch (error) {
                    $log.error('Bug #2599197: Error removing empty table in TinyMCE:', error);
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

            // Bug #2372777: Hook into TinyMCE image dialog to ensure alt text is applied
            editor.on('ExecCommand', (e) => {
                if (e.command === 'mceImage') {
                    setTimeout(() => {
                        const dialog = document.querySelector('.tox-dialog');
                        if (dialog) {
                            console.log('TIP Debug: TinyMCE image dialog detected');

                            // Find the Update/OK button and hook into its click
                            let updateButton = dialog.querySelector('.tox-button--primary') as HTMLButtonElement;

                            // Fallback: find button by text content (OK, Update, etc.)
                            if (!updateButton) {
                                const buttons = dialog.querySelectorAll('.tox-button');
                                for (let i = 0; i < buttons.length; i++) {
                                    const btn = buttons[i];
                                    const text = btn.textContent?.toLowerCase();
                                    if (text?.includes('ok') || text?.includes('update') || text?.includes('save')) {
                                        updateButton = btn as HTMLButtonElement;
                                        break;
                                    }
                                }
                            }
                            if (updateButton) {
                                console.log('TIP Debug: Found Update button');

                                // Store original click handler
                                const originalClick = updateButton.onclick;

                                updateButton.onclick = (event) => {
                                    console.log('TIP Debug: Update button clicked');

                                    // Get current dialog values
                                    const urlInput = dialog.querySelector('input[type="url"]') as HTMLInputElement;
                                    const widthInput = dialog.querySelector('input[placeholder*="Width" i], input[aria-label*="Width" i]') as HTMLInputElement;
                                    const heightInput = dialog.querySelector('input[placeholder*="Height" i], input[aria-label*="Height" i]') as HTMLInputElement;
                                    const altInput = dialog.querySelector('input[placeholder*="Alternate" i], input[aria-label*="Alternate" i], textarea[placeholder*="Alternate" i]') as HTMLInputElement;

                                                                        // Let the original handler run first
                                    if (originalClick) {
                                        originalClick.call(updateButton, event);
                                    }

                                    // Then apply our fix after a short delay
                                    setTimeout(() => {
                                        if (urlInput?.value) {
                                            const images = editor.dom.select(`img[src="${urlInput.value}"]`);
                                            console.log('TIP Debug: Found images to update:', images.length);

                                            images.forEach((img) => {
                                                console.log('TIP Debug: Updating image attributes');

                                                // Apply alt text if provided
                                                if (altInput?.value) {
                                                    img.setAttribute('alt', altInput.value);
                                                    img.setAttribute('title', altInput.value);
                                                    console.log('TIP Debug: Applied alt text:', altInput.value);
                                                }

                                                // Apply dimensions if provided
                                                if (widthInput?.value) {
                                                    img.setAttribute('width', widthInput.value);
                                                    img.style.width = widthInput.value + 'px';
                                                    console.log('TIP Debug: Applied width:', widthInput.value);
                                                }

                                                if (heightInput?.value) {
                                                    img.setAttribute('height', heightInput.value);
                                                    img.style.height = heightInput.value + 'px';
                                                    console.log('TIP Debug: Applied height:', heightInput.value);
                                                }
                                            });
                                        }
                                    }, 100);
                                };
                            }
                        }
                    }, 200);
                }
            });

            // Bug #2372777: Alternative approach - use TinyMCE's NodeChange event to fix images
            editor.on('NodeChange', (e) => {
                // This fires after any changes to the editor content
                const images = editor.dom.select('img');
                images.forEach((img) => {
                    // Ensure images with alt attributes are properly styled
                    if (img.getAttribute('alt')) {
                        img.style.border = '1px solid #ddd';
                    }
                });
            });
        },
        init_instance_callback: (editor) => {
            self.tinyMceLoaded = true;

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
