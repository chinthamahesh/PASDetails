import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from 'react';
import { GeneralSection } from './Sections/General';
import { ReferenceGallery } from './Sections/Reference';
import * as ReactDOMClient from 'react-dom/client';

export class PASDetailsPCF implements ComponentFramework.StandardControl<IInputs, IOutputs> {

    private reactRoot: HTMLDivElement | null = null;
    private _root: ReactDOMClient.Root | null = null;
    
    constructor()
    {

    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void
    {
        this.reactRoot = container;
        this._root = ReactDOMClient.createRoot(container);
        this._root.render(
            React.createElement(React.Fragment, {},
                React.createElement(GeneralSection, {}),
                React.createElement(ReferenceGallery, {})
            )
        );
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void
    {
        // Add code to update control view
    }

    public getOutputs(): IOutputs
    {
        return {};
    }

    public destroy(): void
    {
        // Add code to cleanup control if necessary
    }
}
