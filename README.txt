RIS Download Helper 1.0

설치 (Mac Chrome)
1. ZIP을 압축 해제합니다.
2. chrome://extensions 에서 Developer mode를 켭니다.
3. Load unpacked를 누르고 manifest.json이 들어 있는 ris-download-helper 폴더를 선택합니다.
4. Chrome의 chrome://settings/downloads 에서 Ask where to save each file before downloading을 ON으로 유지합니다.
5. Finder에서 .ris 파일의 Get Info > Open with > EndNote > Change All을 선택합니다.
6. 신뢰하는 논문 사이트의 RIS 파일을 한 번 다운로드합니다. Chrome의 다운로드 목록에서 해당 파일 메뉴의 Always open files of this type을 선택합니다. 이 메뉴가 없거나 자동 열기가 정책으로 금지되어 있다면 저장 확인 창이 남을 수 있습니다.
7. 다시 RIS를 다운로드하고, 일반 PDF도 다운로드하여 각각 자동 저장 / 저장 위치 선택이 되는지 확인합니다.

확장 프로그램의 역할: 실제 파일명 끝이 .ris인 다운로드만 기본 다운로드 폴더의 RIS 하위 폴더로 분류합니다. 중복 파일은 새 이름으로 저장합니다. 다른 파일, 시크릿 다운로드는 건드리지 않습니다. 저장 확인 창 생략과 EndNote 열기는 확장 프로그램이 아니라 Chrome과 macOS의 기본 설정으로 동작합니다. 일부 사이트는 .enw, .txt 등을 사용하므로 이 확장 프로그램의 적용 대상이 아닙니다. Chrome 보안 경고, 명시적인 Save As, 기업 정책을 우회하지 않습니다.

권한: downloads만 사용합니다. 외부 서버로 정보를 전송하지 않습니다. 기존 다운로드 파일을 삭제하지 않습니다.

삭제: chrome://extensions에서 Remove. 자동 열기 설정은 별도로 Chrome 다운로드 메뉴에서 해제합니다.

검증: 코드 구문과 파일명 분류 로직을 테스트했습니다. 실제 Mac Chrome 및 EndNote 연동은 설치 후 테스트가 필요합니다.
