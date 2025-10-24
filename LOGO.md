# Como trocar o logo

Este arquivo descreve como substituir o logo do cabeçalho do projeto.

1. Adicione o arquivo do logo em `public/logo.svg` (ou `public/logo.png`). Arquivos dentro de `public/` são servidos na raiz, portanto o caminho ficará disponível como `/logo.svg`.

2. O componente de cabeçalho já foi atualizado para usar a tag de imagem:

   ```tsx
   <img src="/logo.svg" alt="Turbine logo" className="w-10 h-10 rounded-lg object-cover" />
   ```

   Alternativa (empacotando via Vite): coloque a imagem em `src/assets/` e importe no componente:

   ```tsx
   import Logo from '@/assets/logo.svg';
   // ...
   <img src={Logo} alt="Turbine logo" className="w-10 h-10 rounded-lg object-cover" />
   ```

3. Teste localmente (hot-reload normalmente aplica a mudança automaticamente):

```bash
npm install
npm run dev
```

4. Para testar a build de produção:

```bash
npm run build
npm run preview
```

Dica: prefira SVG para logos vetoriais e mantenha versões otimizadas. Se quiser, posso adicionar um `public/logo.svg` de exemplo — envie seu arquivo ou peça para eu gerar um placeholder.
