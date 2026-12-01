import { Component, input } from '@angular/core';
import { BuildingForm } from '../data/projects';

let uid = 0;

/**
 * Shows a project photo if `src` is set; otherwise draws a simple
 * architectural silhouette so the site looks finished before real photos exist.
 */
@Component({
  selector: 'app-arch-image',
  template: `
    @if (src()) {
      <img [src]="src()" [alt]="alt()" loading="lazy" decoding="async" />
    } @else {
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" [attr.aria-label]="alt()">
        <defs>
          <linearGradient [attr.id]="gid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" [attr.stop-color]="tone()[0]" />
            <stop offset="1" [attr.stop-color]="tone()[1]" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" [attr.fill]="'url(#' + gid + ')'" />
        <g>
          @switch (form()) {
            @case ('gable') {
              <svg:polygon class="solid" points="110,232 110,150 200,86 290,150 290,232" />
              <svg:polygon class="shade" points="200,86 290,150 290,232 200,232" />
              <svg:rect class="glass" x="146" y="168" width="40" height="64" />
              <svg:rect class="glass" x="218" y="168" width="44" height="32" />
            }
            @case ('tower') {
              <svg:rect class="solid" x="104" y="176" width="74" height="56" />
              <svg:rect class="solid" x="168" y="44" width="72" height="188" />
              <svg:rect class="shade" x="204" y="44" width="36" height="188" />
              <svg:path class="mullion" d="M168 72H240M168 94H240M168 116H240M168 138H240M168 160H240M168 182H240M168 204H240" />
              <svg:rect class="glass" x="114" y="196" width="54" height="36" />
            }
            @case ('courtyard') {
              <svg:rect class="solid" x="70" y="150" width="110" height="82" />
              <svg:rect class="solid" x="220" y="128" width="120" height="104" />
              <svg:rect class="shade" x="290" y="128" width="50" height="104" />
              <svg:rect class="glass" x="180" y="150" width="40" height="22" />
              <svg:circle class="tree" cx="200" cy="206" r="22" />
              <svg:rect class="glass" x="236" y="150" width="34" height="46" />
            }
            @case ('pavilion') {
              <svg:rect class="glass" x="112" y="138" width="176" height="94" />
              <svg:path class="column" d="M92 130V232M150 130V232M250 130V232M308 130V232" />
              <svg:rect class="solid" x="56" y="118" width="288" height="12" />
            }
            @case ('terrace') {
              <svg:path class="solid" d="M70 232V184H146V154H222V124H322V232Z" />
              <svg:path class="shade" d="M272 124H322V232H272Z" />
              <svg:path class="green" d="M76 180H140M152 150H216M228 120H316" />
              <svg:path class="mullion" d="M90 200H130M166 172H206M242 144H282" />
            }
          }
        </g>
        <line x1="0" y1="232" x2="400" y2="232" class="ground" />
      </svg>
    }
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; background: var(--paper-2); overflow: hidden; }
    img, svg { width: 100%; height: 100%; object-fit: cover; }
    .solid { fill: rgba(29, 28, 26, 0.82); }
    .shade { fill: rgba(0, 0, 0, 0.22); }
    .glass { fill: rgba(244, 241, 234, 0.62); }
    .tree { fill: rgba(62, 82, 52, 0.7); }
    .mullion { stroke: rgba(244, 241, 234, 0.45); stroke-width: 2; }
    .column { stroke: rgba(29, 28, 26, 0.85); stroke-width: 5; }
    .green { stroke: rgba(84, 110, 66, 0.9); stroke-width: 7; stroke-linecap: round; }
    .ground { stroke: rgba(29, 28, 26, 0.55); stroke-width: 1.5; }
  `,
})
export class ArchImageComponent {
  readonly src = input<string | undefined>();
  readonly alt = input('');
  readonly tone = input<[string, string]>(['#d9d2c3', '#b9b0a0']);
  readonly form = input<BuildingForm>('gable');

  protected readonly gid = `arch-grad-${++uid}`;
}
