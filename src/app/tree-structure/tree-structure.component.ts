import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-tree-structure',
  imports: [CommonModule],
  templateUrl: './tree-structure.component.html',
  styleUrl: './tree-structure.component.scss',
  standalone: true,
})
export class TreeStructureComponent {
  treeStructure: { [key: string]: string[] } = {
  "a":["b","c"],
  "b":["d","e"],
  "c":["f","g"],
  "e":["h","i"],
  "f":["j","k"]
  }
  
  getRootNode(): string | null {
    const allChildren = new Set(Object.values(this.treeStructure).flat());
    const roots = Object.keys(this.treeStructure).filter(k => !allChildren.has(k));
    return roots.length ? roots[0] : null;
  }

  getChildNodes(node: string): string[] {
    return this.treeStructure[node] || [];
  }
}
