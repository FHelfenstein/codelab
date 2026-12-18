import { Accept } from 'react-dropzone';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/dropzone/empty';
import {
  Dropzone as DropzoneRoot,
  DropzoneInput,
  DropzoneUploadIcon,
  DropzoneZone,
} from '@/components/ui/dropzone/components';

import {
  FileList,
  FileListAction,
  FileListActions,
  FileListDescription,
  FileListHeader,
  FileListIcon,
  FileListInfo,
  FileListItem,
  FileListName,
  FileListSize,
} from '@/components/ui/file-list';
import { Trash2 } from 'lucide-react';

type DropzoneProps = {
  file?: File;
  setFile: (file: File | null) => void;
  accept?: Accept;
};

const defaultAccept: Accept = {
  'image/*': ['.jpg', '.png', '.jpeg', '.webp'],
};

export const Dropzone = ({
  file,
  setFile,
  accept = defaultAccept,
}: DropzoneProps) => {
  return (
    <DropzoneRoot
      accept={accept}
      maxSize={5 * 1024 * 1024} // 5 MB
      onDropAccepted={files => setFile(files[0])}
    >
      <div className='flex flex-col gap-4'>
        <DropzoneZone>
          <DropzoneInput />
          <Empty className='gap-4'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>
                <DropzoneUploadIcon />
              </EmptyMedia>
              <EmptyTitle>
                Arraste e solte ou clique para fazer upload
              </EmptyTitle>
              <EmptyDescription>Máximo de 5MB</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </DropzoneZone>
        {file && (
          <FileList>
            <FileListItem>
              <FileListHeader>
                <FileListIcon />
                <FileListInfo>
                  <FileListName>{file.name}</FileListName>
                  <FileListDescription>
                    <FileListSize>{file.size}</FileListSize>
                  </FileListDescription>
                </FileListInfo>
                <FileListActions>
                  <FileListAction onClick={() => setFile(null)}>
                    <Trash2 />
                  </FileListAction>
                </FileListActions>
              </FileListHeader>
            </FileListItem>
          </FileList>
        )}
      </div>
    </DropzoneRoot>
  );
};
