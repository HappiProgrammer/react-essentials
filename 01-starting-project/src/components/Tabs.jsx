export default function Tabs({ children }) {
    return <>
        <menu>
            <TabButton
                isSelected={selectedTopic === 'components'}
                onClick={() => handleSelect('components')}
            >Click
                Components
            </TabButton>
            <TabButton
                isSelected={selectedTopic === 'jsx'}
                onClick={() => handleSelect('jsx')}
            >
                JSX
            </TabButton>
            <TabButton
                isSelected={selectedTopic === 'props'}
                onClick={() => handleSelect('props')}
            >
                Props
            </TabButton>
            <TabButton
                isSelected={selectedTopic === 'state'}
                onClick={() => handleSelect('state')}
            >
                State
            </TabButton>
        </menu>
        {children}
    </>
}